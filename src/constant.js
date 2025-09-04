/**
 * @fileoverview This file contains constants used throughout the application.
 */

const inventorColumns = {
  columns: [
    "Date d'enregistrement", 
    "Date d'ouverture de la session", 
    "Date d'ouverture clôture de la session", 
    "Nom de la session",
    "Chef d'inventaire"
],
  elementKeys: [
    "created_at",
    "start_date",
    "end_date",
    "name",
    "chief",
]
}

export { inventorColumns };