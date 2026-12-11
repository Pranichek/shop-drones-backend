import "dotenv/config"

function required(field: string): string{
    const value= process.env[field]
    if (!value) {
        throw new Error('${name} is not defined')
    } return value
}

function positiveInt(name: string, fallback: number){
    const raw = process.env[name]
    if (raw === undefined || raw === ""){
        return fallback
    }
    const value = Number(raw)
    if (!Number.isSafeInteger(value) || value <= 0){
        throw new  Error('${field} must be number')
    }
}

export const Config = {
    port: positiveInt("PORT", 3000),
    crossOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
    databaseUrl: required("DATABASE_URL")
}