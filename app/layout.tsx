import type { Metadata } from "next";
import CabeceraApp from "@/components/CabeceraApp";
import { AuthProvider } from "@/context/AuthContext";
import { ProductosLocalesProvider } from "@/context/ProductosLocalesContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "MarketLens",
  description: "Catálogo de productos con búsqueda, detalle y gestión simulada.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>
          <ProductosLocalesProvider>
            <CabeceraApp />
            <main>{children}</main>
          </ProductosLocalesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
