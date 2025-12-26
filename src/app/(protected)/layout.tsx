import Navbar from "@/components/general/Navbar";
import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import LeftSidebar from "@/components/general/LeftSidebar";
import RightSidebar from "@/components/general/RightSidebar";

export default async function Layout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	const session = await auth();

	if (!session) {
		redirect("/");
	}

	return (
		<>
			<Navbar />
			<LeftSidebar />
			<div className="text-white mx-2 md:mx-20 lg:ml-110 xl:mr-100 mt-20">
				{children}
			</div>
			<RightSidebar />
		</>
	);
}
