import profileData from '@/data/profile.json';
import ProfileCard from './ProfileCard';
import SkillsSection from './SkillsSection';
import LearningGraph from './LearningGraph';
import CertificatesSection from './CertificatesSection';

const Profile = () => {
  const { user, stats, skills, certificates, learningActivity } = profileData;

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-5">
        <ProfileCard user={user} stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-1">
            <SkillsSection skills={skills} />
          </div>
          <div className="lg:col-span-2">
            <LearningGraph data={learningActivity} />
          </div>
        </div>

        <CertificatesSection certificates={certificates} />
      </div>
    </div>
  );
};

export default Profile;