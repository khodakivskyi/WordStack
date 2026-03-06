"use client";

import "./globals.css";
import Header from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider"
import React from "react";

export default function RootLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <html lang="en" suppressHydrationWarning>
            <body>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                <Header/>
                {children}
            </ThemeProvider>
            </body>
            </html>
        </>
    )
}
