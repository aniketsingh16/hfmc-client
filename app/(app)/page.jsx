import Image from "next/image";
import { sanityFetch } from "@/sanity/lib/live";
import Container from "@/components/layouts/Container";
import HeaderDefault from "@/components/shared/headers/HeaderDefault";
import HomeOneTopBanners from "@/components/partials/homepages/home-1/HomeOneTopBanners";
import FeaturedProducts from "@/components/shared/sections/FeaturedProducts";
import Subscribe from "@/components/shared/sections/Subscribe";
import FollowInstagram from "@/components/shared/sections/FollowInstagram";
import HomeOnePromotionsTwo from "@/components/partials/homepages/home-1/HomeOnePromotionsTwo";
import LatestProducts from "@/components/partials/homepages/sections/LatestProducts";
import TopSellers from "@/components/partials/homepages/sections/TopSellers";
import PromotionSecureInformation from "@/components/shared/sections/PromotionSecureInformation";
import BestDealOfWeek from "@/components/partials/homepages/sections/BestDealOfWeek";

export default async function Home() {

  const { data: products } = await sanityFetch({
    query: `*[_type == "allProducts"]{
      ...,
      category->{
        _id,
        "name": coalesce(name, title),
        slug
      }
    }`
  });

  const { data: categories } = await sanityFetch({
    query: `*[_type == "category"]`
  })

  console.log(products)
  return (
    <Container
      title="Healthfirst Medicorp"
      header={<HeaderDefault classes="without-border" products={products} />}
    >
      <main id="homepage-one">
       <HomeOneTopBanners />
         {/* <HomeOnePromotions /> */}
        {/* <LatestProducts products={products} /> */}
        <TopSellers categoriesProducts={products} /> 
        <div className="container">
          <PromotionSecureInformation />
        </div>
        <BestDealOfWeek />
        
        {/* <HomeOnePromotionsTwo /> */}
        <FeaturedProducts featured_products={products} />
        {/* <Testimonials testimonials={testimonials} /> */}
        <FollowInstagram /> 
        <Subscribe /> 
      </main>
    </Container>
  );
}
