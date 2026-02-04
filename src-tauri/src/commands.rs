// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
pub fn greet(name: &str) -> () {
    println!("Hello, {}! You've been greeted from Rust!", name)
}

struct User {
    name: String,
    password: String,
}

#[tauri::command]
pub fn save_user_data(name: &str, password: &str) -> User {
    User {
        name: name.to_string(),
        password: password.to_string(),
    }
}
