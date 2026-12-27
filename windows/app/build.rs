include!("../common/build_support.rs");
fn main() {
    miftah_build("Miftah", "Miftah, an Islamic homeschool for children aged 2 to 18");
    /* the lessons, zipped by tools/build_windows.py */
    let zip = std::env::var("MIFTAH_APP_ZIP").unwrap_or_else(|_| {
        let d = std::path::PathBuf::from(std::env::var("CARGO_MANIFEST_DIR").unwrap()).join("..").join("..").join("build").join("windows").join("app.zip");
        d.to_string_lossy().into_owned()
    });
    println!("cargo:rustc-env=MIFTAH_APP_ZIP={}", zip);
    println!("cargo:rerun-if-env-changed=MIFTAH_APP_ZIP");
    println!("cargo:rerun-if-changed={}", zip);
    println!("cargo:rerun-if-changed=../shim.js");
    /* the public half of the key that signs version.json. It is no secret, and lives in the project so that no build can leave it out:
       without it a copy can never check for updates. A fork puts its own there, or sets the variable. */
    let file = std::path::PathBuf::from(std::env::var("CARGO_MANIFEST_DIR").unwrap()).join("..").join("..").join("tools").join("update-public-key.txt");
    let key = std::env::var("MIFTAH_UPDATE_PUBLIC_KEY").unwrap_or_else(|_| std::fs::read_to_string(&file).unwrap_or_default());
    println!("cargo:rustc-env=MIFTAH_UPDATE_PUBLIC_KEY={}", key.trim());
    println!("cargo:rerun-if-env-changed=MIFTAH_UPDATE_PUBLIC_KEY");
    println!("cargo:rerun-if-changed={}", file.display());
}
