import sqlite3 from "sqlite3";
import { open } from "sqlite";

export async function openDB() {
  return open({
    filename: "./crm.db",   // database file in project root
    driver: sqlite3.Database
  });
}
