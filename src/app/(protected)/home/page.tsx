import CreatePostInput from "@/components/post/CreatePostInput";
import { auth } from "../../../../auth";
import Feed from "@/components/post/Feed";

export default async function HomePage() {
	const session = await auth();

	return (
		<div>
			<CreatePostInput />
			{session?.user?.id && <Feed userId={session.user.id} />}
		</div>
	);
}
