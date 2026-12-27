//! The family's photos, videos, simulations and recordings: which are in use, which are put aside, and how they travel.
//! The page knows which files the record still uses (web/js/core/files.js) and says so with `keepFiles`. A child's recording or a photo that is
//! no longer used is moved to aside\ for thirty days, then erased. Only files in use are ever put in a family file or offered to a phone.
//! The phone's side is android/src/com/miftah/app/FamilyFiles.java: the same rules, the same limits.
use std::collections::{HashMap, HashSet};
use std::fs;
use std::io::{Read, Write};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Mutex;

use serde_json::{json, Map, Value};

use crate::store;

/* one set of limits for the phone and the computer (FamilyFiles.java and web/js/core/files.js say the same; tools/files-check.js compares them) */
pub const MAX_RECORD: u64 = 60_000_000;
pub const MAX_FILE: u64 = 1024 * 1024 * 1024;
pub const MAX_FILES: usize = 5000;
pub const MAX_FAMILY: u64 = 2 * 1024 * 1024 * 1024;
pub const ASIDE_MS: u64 = 30 * 86_400_000;

#[derive(Clone, Default)]
pub struct Want { pub media: Vec<String>, pub voice: Vec<String> }
impl Want {
    pub fn parse(text: &str) -> Option<Want> {
        let v: Value = serde_json::from_str(text).ok()?;
        let l = |k: &str| -> Option<Vec<String>> { v.get(k)?.as_array()?.iter().map(|x| x.as_str().map(String::from)).collect() };
        Some(Want { media: l("media")?, voice: l("voice")? })
    }
}
/* a child's own recitation, by its name: only these are ever put aside. A parent's voice stays until it is recorded over */
fn childs(name: &str) -> bool { let n = name.to_ascii_lowercase(); n.starts_with("take_") || n.starts_with("rec_") }

/// The two folders in use and the one beside them.
pub struct Place { pub media: PathBuf, pub voice: PathBuf, pub aside: PathBuf }
fn place() -> Place { let d = store::dirs(); Place { media: d.media.clone(), voice: d.voice.clone(), aside: d.root.join("aside") } }

static LIVE: Mutex<Option<Want>> = Mutex::new(None);
/* moving files about is done by one thread at a time */
static MOVING: Mutex<()> = Mutex::new(());
static SEQ: AtomicU64 = AtomicU64::new(0);

fn sizes(dir: &Path) -> Vec<(String, u64)> { store::names(dir).into_iter().map(|n| { let l = fs::metadata(dir.join(&n)).map(|m| m.len()).unwrap_or(0); (n, l) }).collect() }

struct Aside { path: PathBuf, at: u64, media: bool, name: String, bytes: u64 }
impl Place {
    /* aside\<when>-m-<name> or <when>-v-<name>: the name says everything, so there is no list to lose */
    fn asides(&self) -> Vec<Aside> {
        let mut out: Vec<Aside> = sizes(&self.aside).into_iter().filter_map(|(n, bytes)| {
            let mut p = n.splitn(3, '-');
            let (at, kind, name) = (p.next()?.parse().ok()?, p.next()?, p.next()?.to_string());
            if kind != "m" && kind != "v" { return None; }
            Some(Aside { path: self.aside.join(&n), at, media: kind == "m", name, bytes })
        }).collect();
        out.sort_by_key(|a| std::cmp::Reverse(a.at));
        out
    }
    fn aside_note(&self) -> Value {
        let l = self.asides();
        json!({ "files": l.len(), "bytes": l.iter().map(|a| a.bytes).sum::<u64>(), "first": l.last().map(|a| a.at).unwrap_or(0) })
    }
    pub fn list(&self) -> Value {
        let m = |d: &Path| Value::Object(sizes(d).into_iter().map(|(n, b)| (n, json!(b))).collect::<Map<_, _>>());
        json!({ "media": m(&self.media), "voice": m(&self.voice), "aside": self.aside_note() })
    }
    /* what is in use stays, or comes back; the rest is put aside; what has been aside for thirty days is erased */
    pub fn keep(&self, want: &Want, now: u64) -> Value {
        let _ = fs::create_dir_all(&self.aside);
        let (mut moved, mut back, mut erased) = (0, 0, 0);
        for (dir, names, media) in [(&self.media, &want.media, true), (&self.voice, &want.voice, false)] {
            let used: HashSet<String> = names.iter().map(|n| n.to_lowercase()).collect();
            let mut here = HashSet::new();
            for n in store::names(dir) {
                let low = n.to_lowercase();
                if used.contains(&low) || (!media && !childs(&n)) { here.insert(low); continue; }
                let to = self.aside.join(format!("{}-{}-{}", now, if media { "m" } else { "v" }, n));
                if fs::rename(dir.join(&n), to).is_ok() { moved += 1; }
            }
            for a in self.asides().into_iter().filter(|a| a.media == media) {
                let low = a.name.to_lowercase();
                if !used.contains(&low) || here.contains(&low) || store::safe(&a.name).is_none() { continue; }
                if fs::rename(&a.path, dir.join(&a.name)).is_ok() { back += 1; here.insert(low); }
            }
        }
        for a in self.asides() {
            if a.at > now + 86_400_000 {
                /* the clock was ahead when this was put aside: its thirty days start today */
                let _ = fs::rename(&a.path, self.aside.join(format!("{}-{}-{}", now, if a.media { "m" } else { "v" }, a.name)));
            } else if now > a.at + ASIDE_MS && fs::remove_file(&a.path).is_ok() { erased += 1; }
        }
        let mut o = self.aside_note();
        o["moved"] = json!(moved); o["back"] = json!(back); o["erased"] = json!(erased);
        o
    }
    pub fn erase_aside(&self) -> bool { self.asides().iter().filter(|a| fs::remove_file(&a.path).is_err()).count() == 0 }
}

pub fn list() -> String { place().list().to_string() }
pub fn keep(text: &str) -> Option<String> {
    let want = Want::parse(text)?;
    let _g = MOVING.lock().unwrap();
    let note = place().keep(&want, store::now_ms());
    *LIVE.lock().unwrap() = Some(want);
    Some(note.to_string())
}
pub fn erase_aside() -> bool { let _g = MOVING.lock().unwrap(); place().erase_aside() }
/* what a phone may be told about and may fetch: in use, and here. Nothing until the page has said what is in use */
pub fn offered(media: bool) -> Vec<(String, u64)> {
    let g = LIVE.lock().unwrap();
    let Some(w) = g.as_ref() else { return vec![] };
    let used: HashSet<String> = (if media { &w.media } else { &w.voice }).iter().map(|n| n.to_lowercase()).collect();
    let d = store::dirs();
    sizes(if media { &d.media } else { &d.voice }).into_iter().filter(|(n, _)| used.contains(&n.to_lowercase())).collect()
}
pub fn offers(media: bool, name: &str) -> bool { offered(media).iter().any(|(n, _)| n.eq_ignore_ascii_case(name)) }
/* left behind when the app was closed in the middle of something: pieces of a copy, and an unopened family file */
pub fn tidy() {
    let d = store::dirs();
    let old = |p: &Path| fs::metadata(p).and_then(|m| m.modified()).ok().and_then(|t| t.elapsed().ok()).is_some_and(|e| e.as_secs() > 86_400);
    for dir in [&d.media, &d.voice] {
        for e in fs::read_dir(dir).into_iter().flatten().flatten() {
            let p = e.path();
            if p.extension().is_some_and(|x| x == "tmp") && old(&p) { let _ = fs::remove_file(p); }
        }
    }
    for e in fs::read_dir(&d.root).into_iter().flatten().flatten() {
        if e.file_name().to_string_lossy().starts_with("family-stage-") && old(&e.path()) { let _ = fs::remove_dir_all(e.path()); }
    }
}
pub fn free_space(dir: &Path) -> u64 {
    use windows::Win32::Storage::FileSystem::GetDiskFreeSpaceExW;
    let mut free = 0u64;
    let p = miftah_common::h(&dir.to_string_lossy());
    unsafe { if GetDiskFreeSpaceExW(&p, Some(&mut free), None, None).is_ok() { free } else { u64::MAX } }
}

/* ---------- the family file: the record, with the photos, videos, simulations and recordings the page asks for. The same zip the phone makes ---------- */
pub struct Packed { pub files: usize, pub bytes: u64 }
fn why(e: &std::io::Error) -> &'static str { if matches!(e.raw_os_error(), Some(112) | Some(39)) || e.kind() == std::io::ErrorKind::StorageFull { "space" } else { "write" } }
fn zip_why(e: zip::result::ZipError) -> &'static str { match e { zip::result::ZipError::Io(e) => why(&e), _ => "write" } }

pub fn pack_family(path: &Path, json: &str, want: &Want) -> Result<Packed, &'static str> { pack_in(&place(), path, json, want) }
fn pack_in(at: &Place, path: &Path, json: &str, want: &Want) -> Result<Packed, &'static str> {
    if json.len() as u64 > MAX_RECORD { return Err("record"); }
    let mut parts = vec![];
    let mut total = 0u64;
    for (dir, pre, names) in [(&at.media, "media/", &want.media), (&at.voice, "voice/", &want.voice)] {
        for n in names {
            let n = store::safe(n).ok_or("missing")?;
            let m = fs::metadata(dir.join(&n)).ok().filter(|m| m.is_file()).ok_or("missing")?;
            total += m.len();
            parts.push((dir.join(&n), format!("{pre}{n}"), m.len()));
        }
    }
    if parts.len() + 1 > MAX_FILES || total > MAX_FAMILY { return Err("size"); }
    let mut temp = path.as_os_str().to_owned();
    temp.push(format!(".miftah-{}-{}.tmp", std::process::id(), SEQ.fetch_add(1, Ordering::Relaxed)));
    let temp = PathBuf::from(temp);
    let out = write_zip(&temp, json, &parts).and_then(|_| whole(&temp, json, &parts)).and_then(|_| fs::rename(&temp, path).map_err(|e| why(&e)));
    if let Err(e) = out { let _ = fs::remove_file(&temp); return Err(e); }
    Ok(Packed { files: parts.len(), bytes: total })
}
type Part = (PathBuf, String, u64);
fn write_zip(temp: &Path, json: &str, parts: &[Part]) -> Result<(), &'static str> {
    use zip::write::SimpleFileOptions;
    let f = fs::File::options().create_new(true).write(true).open(temp).map_err(|e| why(&e))?;
    let mut z = zip::ZipWriter::new(f);
    z.start_file("family.json", SimpleFileOptions::default().compression_method(zip::CompressionMethod::Deflated)).map_err(zip_why)?;
    z.write_all(json.as_bytes()).map_err(|e| why(&e))?;
    let stored = SimpleFileOptions::default().compression_method(zip::CompressionMethod::Stored).large_file(true);
    for (src, name, len) in parts {
        let mut src = fs::File::open(src).map_err(|_| "missing")?;
        z.start_file(name.as_str(), stored).map_err(zip_why)?;
        if std::io::copy(&mut src, &mut z).map_err(|e| why(&e))? != *len { return Err("missing"); }
    }
    z.finish().map_err(zip_why)?.sync_all().map_err(|e| why(&e))
}
/* the finished file is opened again and read to the end, the way another device will read it, before anyone is told it is saved */
fn whole(path: &Path, json: &str, parts: &[Part]) -> Result<(), &'static str> {
    let mut z = zip::ZipArchive::new(fs::File::open(path).map_err(|_| "check")?).map_err(|_| "check")?;
    if z.len() != parts.len() + 1 { return Err("check"); }
    let mut text = Vec::new();
    z.by_name("family.json").map_err(|_| "check")?.take(MAX_RECORD + 1).read_to_end(&mut text).map_err(|_| "check")?;
    if text != json.as_bytes() { return Err("check"); }
    let want: HashMap<&str, u64> = parts.iter().map(|(_, n, l)| (n.as_str(), *l)).collect();
    for i in 0..z.len() {
        let mut e = z.by_index(i).map_err(|_| "check")?;
        if e.name() == "family.json" { continue; }
        let len = *want.get(e.name()).ok_or("check")?;
        /* reading to the end also compares the checksum */
        if std::io::copy(&mut e, &mut std::io::sink()).map_err(|_| "check")? != len { return Err("check"); }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    fn at(tag: &str) -> (PathBuf, Place) {
        let root = std::env::temp_dir().join(format!("miftah-files-{}-{}-{}", tag, std::process::id(), store::now_ms()));
        let p = Place { media: root.join("media"), voice: root.join("voice"), aside: root.join("aside") };
        for d in [&p.media, &p.voice, &p.aside] { fs::create_dir_all(d).unwrap(); }
        (root, p)
    }
    fn want(media: &[&str], voice: &[&str]) -> Want { Want { media: media.iter().map(|s| s.to_string()).collect(), voice: voice.iter().map(|s| s.to_string()).collect() } }
    const DAY: u64 = 86_400_000;

    #[test]
    fn what_is_not_used_is_put_aside_comes_back_and_is_erased_after_thirty_days() {
        let (root, p) = at("keep");
        for n in ["take_a.m4a", "take_b.m4a", "rec_k_1_1.m4a", "ar_x.m4a", "p1abc.m4a"] { fs::write(p.voice.join(n), n).unwrap(); }
        for n in ["m1.png", "m2.mp4"] { fs::write(p.media.join(n), n).unwrap(); }
        let now = 100 * DAY;
        let r = p.keep(&want(&["m1.png"], &["take_a.m4a"]), now);
        assert_eq!((r["moved"].as_u64(), r["files"].as_u64()), (Some(3), Some(3)));
        let mut left = store::names(&p.voice); left.sort();
        assert_eq!(left, ["ar_x.m4a", "p1abc.m4a", "take_a.m4a"]);   /* a parent's voice is never put aside */
        assert_eq!(store::names(&p.media), ["m1.png"]);
        /* an earlier record is put back within the thirty days: its recording comes back whole */
        let r = p.keep(&want(&["m1.png"], &["take_a.m4a", "take_b.m4a"]), now + 29 * DAY);
        assert_eq!((r["back"].as_u64(), r["erased"].as_u64()), (Some(1), Some(0)));
        assert_eq!(fs::read(p.voice.join("take_b.m4a")).unwrap(), b"take_b.m4a");
        let r = p.keep(&want(&["m1.png"], &["take_a.m4a", "take_b.m4a"]), now + 30 * DAY + 1);
        assert_eq!((r["erased"].as_u64(), r["files"].as_u64()), (Some(2), Some(0)));
        /* put aside while the clock was a year ahead: not kept for a year */
        p.keep(&want(&[], &["take_a.m4a"]), now + 365 * DAY);
        assert_eq!(p.keep(&want(&[], &["take_a.m4a"]), now)["first"].as_u64(), Some(now));
        assert!(p.erase_aside());
        assert_eq!(p.asides().len(), 0);
        let _ = fs::remove_dir_all(root);
    }

    #[test]
    fn a_family_file_holds_what_was_asked_for_and_nothing_else_and_opens_again() {
        let (root, p) = at("pack");
        fs::write(p.media.join("m1.png"), vec![7u8; 200_000]).unwrap();
        fs::write(p.voice.join("take_a.m4a"), b"in use").unwrap();
        fs::write(p.voice.join("take_removed.m4a"), b"removed").unwrap();
        let (out, json) = (root.join("family.zip"), "{\"profiles\":[]}");
        let r = pack_in(&p, &out, json, &want(&["m1.png"], &["take_a.m4a"])).ok().unwrap();
        assert_eq!((r.files, r.bytes), (2, 200_006));
        let z = zip::ZipArchive::new(fs::File::open(&out).unwrap()).unwrap();
        let mut names: Vec<_> = z.file_names().map(String::from).collect(); names.sort();
        assert_eq!(names, ["family.json", "media/m1.png", "voice/take_a.m4a"]);
        /* a file that went missing, or a name that leads elsewhere: no half family file is left behind */
        let other = root.join("other.zip");
        assert_eq!(pack_in(&p, &other, json, &want(&["gone.png"], &[])).err(), Some("missing"));
        assert_eq!(pack_in(&p, &other, json, &want(&["..\\voice\\take_removed.m4a"], &[])).err(), Some("missing"));
        assert!(!other.exists());
        /* one changed byte inside a finished file is found */
        let parts = vec![(p.media.join("m1.png"), "media/m1.png".to_string(), 200_000), (p.voice.join("take_a.m4a"), "voice/take_a.m4a".to_string(), 6)];
        assert!(whole(&out, json, &parts).is_ok());
        let mut b = fs::read(&out).unwrap(); let mid = b.len() / 2; b[mid] ^= 1; fs::write(&out, b).unwrap();
        assert_eq!(whole(&out, json, &parts).err(), Some("check"));
        let left: Vec<_> = fs::read_dir(&root).unwrap().flatten().filter(|e| e.file_name().to_string_lossy().ends_with(".tmp")).collect();
        assert!(left.is_empty());
        let _ = fs::remove_dir_all(root);
    }
}
