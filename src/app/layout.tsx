import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import QueryProvider from "../../providers/QueryProvider";
import { ToastContainer } from "react-toastify";
import { SessionProvider } from "next-auth/react";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Nextjs Social Media App",
	description: "Nextjs Fullstack Course",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased bg-dark-1`}
			>
				<QueryProvider>
					<SessionProvider>{children}</SessionProvider>
				</QueryProvider>
				<ToastContainer
					position="bottom-right"
					theme="dark"
					hideProgressBar={true}
					autoClose={3000}
				/>
			</body>
		</html>
	);
}
