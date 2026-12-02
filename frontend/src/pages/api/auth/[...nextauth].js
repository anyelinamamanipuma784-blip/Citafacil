import NextAuth from "next-auth";
import { authOptions } from "@/lib/authOptions";

// Igual que en el laboratorio: NextAuth atiende todas las rutas /api/auth/*
export default NextAuth(authOptions);