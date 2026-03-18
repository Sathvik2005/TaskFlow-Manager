import "../styles/globals.css";

export const metadata = {
  title: "TaskFlow Manager",
  description: "Secure task management with JWT and AES protection",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
