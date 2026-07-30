// import { notFound } from "next/navigation";
// import { sanityFetch } from "@/sanity/lib/live";
// import { PRODUCT_BY_SLUG_QUERY } from "@/lib/sanity/queries/products";
// import { ProductGallery } from "@/components/app/ProductGallery";
// import { ProductInfo } from "@/components/app/ProductInfo";

// interface ProductPageProps {
//   params: Promise<{
//     slug: string;
//   }>;
// }

// export default async function ProductPage({ params }: ProductPageProps) {
//   const { slug } = await params;

//   const { data: product } = await sanityFetch({
//     query: PRODUCT_BY_SLUG_QUERY,
//     params: { slug },
//   });

//   if (!product) {
//     notFound();
//   }

//   return (
//     <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
//       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//         <div className="grid gap-8 lg:grid-cols-2">
//           {/* Image Gallery */}
//           <ProductGallery images={product.images} productName={product.name} />

//           {/* Product Info */}
//           <ProductInfo product={product} />
//         </div>
//       </div>
//     </div>
//   );
// }



// import { client, urlFor } from "@/utilities/client";
// import Router, { useRouter } from "next/router";
// import ProductRepository from "@/repositories/ProductRepository";
import SkeletonProductDetail from "@/components/elements/skeletons/SkeletonProductDetail";
import BreadCrumb from "@/components/elements/BreadCrumb";
import Container from "@/components/layouts/Container";
import WidgetProductPromotion from "@/components/shared/widgets/WidgetProductPromotion";
import DetailDefault from "@/components/elements/detail/DetailDefault";
import WidgetShopRelatedProducts from "@/components/shared/widgets/WidgetShopRelatedProducts";
import WidgetShopPromotion from "@/components/shared/widgets/WidgetShopPromotion";
import CustomerBought from "@/components/partials/products/CustomerBought";
import useGetProducts from "@/hooks/useGetProducts";
import { Image } from "antd";
import Rating from "@/components/elements/Rating";
import { defineQuery } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { PRODUCT_BY_SLUG_QUERY } from "@/lib/sanity/queries/products";


// export default async function ProductDetailPage ({ product, similarProducts }) => {
    export default async function ProductDetailPage ({ params }) {
// export default const ProductDetailPage = ({ product }) => {
    //     console.log("//////////////////////products")
    const { slug } = await params;
    console.log("sluggggggg",slug)

    const product_query = defineQuery(`
        *[_type == "allProducts" && slug.current == $slug][0]
    `);

    // if (!product) {
    //     notFound();
    // }
    const { data: product } = await sanityFetch({
        query: product_query,
        params: { slug },
    });
    console.log("In prodcut page",product)

    // // View area
    let productView;

    if (product === null) {
        productView = (
            <div className="container">
                <SkeletonProductDetail />
            </div>
        );
    } else {
        // Yaha product aana chiaye so that it can be passed as a prop fro detaled view.
        productView = <DetailDefault product={product} />;
    }
    const breadcrumb = [
        {
            id: 1,
            text: "Home",
            url: "/",
        },
        {
            id: 2,
            text: "Shop",
            url: "/shop",
        },
        {
            id: 3,
            text: `${product.item}`
        },
    ];
    return (        
        // Single Page Item Details

        <Container title="Product">
            <div className="ps-page ps-page--product">
                <div className="container">
                    <div className="ps-page__header">
                        <BreadCrumb breacrumb={breadcrumb} />
                    </div>
                    <div className="ps-page__content">
                        <div className="ps-layout--with-sidebar ps-reverse">
                            <div className="ps-layout__left">
                                <WidgetProductPromotion />
                                {/* <WidgetShopRelatedProducts /> */}
                                <WidgetShopPromotion />
                            </div>
                            <div className="ps-layout__right">
                                {productView}
                            </div>
                        </div>
                    </div>
                </div>
                {/* <CustomerBought similarProducts = {similarProducts}/> */}
            </div>
        </Container>
    );
};
