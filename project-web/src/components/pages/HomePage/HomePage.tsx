import CommunityFeed from "./HomePageSections/CommunityFeed";
import FeaturedRides from "./HomePageSections/FeaturedRides";
import Hero from "./HomePageSections/Hero";
import JoinCTA from "./HomePageSections/JoinCTA";
import MemberSpotlight from "./HomePageSections/MemberSpotlight";

function HomePage() {
    return (
    <>
        <Hero/>
        <FeaturedRides/>
        <CommunityFeed/>
        <MemberSpotlight/>
        <JoinCTA/>
    </>
    );
}

export default HomePage;