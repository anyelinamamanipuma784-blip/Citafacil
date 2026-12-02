import GoogleProvider from "next-auth/providers/google";

// Configuración de NextAuth: solo se usa para el flujo con Google.
// La sesión de la aplicación sigue siendo nuestro JWT (cookie maison_token).
export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  // La sesión de NextAuth dura solo unos minutos: es un paso intermedio.
  // En seguida /api/sesion/google la cambia por la sesión de la aplicación.
  session: { strategy: "jwt", maxAge: 300 },
  jwt: { maxAge: 300 },

  // Si algo falla, se vuelve a nuestra página de login (con ?error=...)
  pages: { signIn: "/login", error: "/login" },

  callbacks: {
    // Solo se acepta si Google confirma que el correo está verificado
    async signIn({ account, profile }) {
      return (
        account?.provider === "google" &&
        Boolean(profile?.email) &&
        profile.email_verified === true
      );
    },

    // Al iniciar sesión, guardamos los datos de Google dentro del token cifrado
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.google = {
          correo: profile.email,
          nombre: profile.given_name || profile.name || "",
          apellido: profile.family_name || "",
          verificado: profile.email_verified === true,
        };
      }
      return token;
    },
  },
};