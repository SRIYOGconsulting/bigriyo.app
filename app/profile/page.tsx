import ProfileDetails from "@/components/profile/ProfileDetails";
import ProfileForm from "@/components/profile/ProfileForm";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Profile | BIGRIYO",
  description: "Manage your user profile at BIGRIYO."
};

const Profile = () => {
  return (
    <>
      <Ribbon name="Profile" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Current Session"
          subHeading="Manage your account details and contact information. You can also find the option to change password here."
        />
        <div className="border-2 border-border rounded-lg px-4 py-8 md:px-8">
          <ProfileDetails />
          <ProfileForm />
        </div>
      </div>
    </>
  );
};

export default Profile;
