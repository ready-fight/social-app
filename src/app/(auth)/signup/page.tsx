import SignupComponent from "@/components/auth/SignupComponent";
import { auth } from "../../../../auth";
import { redirect } from "next/navigation";

export default async function SignupPage() {

    const session = await auth();

	if (session) {
		redirect("/home");
	}

    return (
        <SignupComponent />
    )
}