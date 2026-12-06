import { Hero } from '../components/Hero';
import { NetflixShowcase } from '../components/showcase/NetflixShowcase';
import { ServicesHubStrip } from '../components/ServicesHubStrip';
import { StatsSection } from '../components/StatsSection';
import { WhyChooseTVH } from '../components/WhyChooseTVH';
import { FinalCTA } from '../components/FinalCTA';
import { SeoHead } from '../seo/SeoHead';
import { buildOrganizationSchema, buildWebsiteSchema } from '../seo/schema';

interface HomePageProps {
  introDone: boolean;
}

export function HomePage({ introDone }: HomePageProps) {
  return (
    <>
      <SeoHead
        title="The Visual House (TVH) | Creative Services Under One Roof in India"
        description="The Visual House (TVH) is a one-stop creative studio in India for video editing, Instagram Reel editing, graphic design, motion graphics, and social media management."
        path="/"
        schemas={[buildOrganizationSchema(), buildWebsiteSchema()]}
      />
      <Hero introDone={introDone} />
      <NetflixShowcase />
      <ServicesHubStrip />
      <StatsSection />
      <WhyChooseTVH />
      <FinalCTA />
    </>
  );
}
