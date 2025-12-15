export const metadata = {
  title: 'AES AI',
  description: 'Chatbot AI yang ramah dan siap membantumu!',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}