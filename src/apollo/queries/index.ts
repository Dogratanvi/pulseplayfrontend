import { gql } from "@apollo/client";

export interface HomeLogoClient {
  id: string;
  status?: boolean | null;
  slug?: string | null;
  projectName?: string | null;
  blackAndWhiteLogo?: {
    isVisible?: boolean | null;
    logo?: string | null;
  } | null;
}

export interface GetAllLogoHomePageData {
  getAllLogoHomePage: HomeLogoClient[];
}

export const ALL_LOGOS_HOMEPAGE = gql`
  query GetAllLogoHomePage {
    getAllLogoHomePage {
      id
      status
      slug
      projectName
      blackAndWhiteLogo {
        isVisible
        logo
      }
    }
  }
`;

export interface LogoSliderItem {
  clientId: string;
  projectName?: string | null;
  slug?: string | null;
  status?: boolean | null;
  logo?: string | null;
}

export interface GetLogoSliderData {
  getLogoSlider: {
    id?: string | null;
    isConfigured?: boolean | null;
    row1?: LogoSliderItem[] | null;
    row2?: LogoSliderItem[] | null;
    row3?: LogoSliderItem[] | null;
  } | null;
}

export const GET_LOGO_SLIDER = gql`
  query GetLogoSlider {
    getLogoSlider {
      id
      isConfigured
      row1 {
        clientId
        projectName
        slug
        status
        logo
      }
      row2 {
        clientId
        projectName
        slug
        status
        logo
      }
      row3 {
        clientId
        projectName
        slug
        status
        logo
      }
    }
  }
`;

export interface AddContactusFormVars {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  organization?: string;
  services?: string;
  solutions?: string;
  amxId?: string;
}

export interface AddContactusFormData {
  addContactusForm: {
    name?: string | null;
  } | null;
}

export const ADD_CONTACTUS_FORM = gql`
  mutation AddContactusForm(
    $name: String
    $email: String
    $phone: String
    $message: String
    $organization: String
    $services: String
    $solutions: String
    $amxId: String
  ) {
    addContactusForm(
      name: $name
      email: $email
      phone: $phone
      message: $message
      organization: $organization
      services: $services
      solutions: $solutions
      amxId: $amxId
    ) {
      name
    }
  }
`;

export interface NewsLetterVars {
  email: string;
}

export interface NewsLetterData {
  newsLetter: {
    email?: string | null;
  } | null;
}

export const SUBSCRIBE_NEWSLETTER = gql`
  mutation NewsLetter($email: String!) {
    newsLetter(email: $email) {
      email
    }
  }
`;

export interface PublicTestimonial {
  id?: string | null;
  slug?: string | null;
  testimonialName?: string | null;
  testimonialDescription?: string | null;
  testimoniaDesignation?: string | null;
  company?: string | null;
  testimonialImage?: string | null;
  youtubeUrl?: string | null;
  status?: boolean | null;
  sort?: number | null;
  createdAt?: string | null;
  caseStudies?: {
    value?: string | null;
    label?: string | null;
  } | null;
}

export interface GetPublicTestimonialsData {
  getTestimonialClientWeb: PublicTestimonial[];
}

export const PUBLIC_TESTIMONIALS = gql`
  query GetPublicTestimonials {
    getTestimonialClientWeb {
      id
      slug
      testimonialName
      testimonialDescription
      testimoniaDesignation
      company
      testimonialImage
      youtubeUrl
      status
      sort
      createdAt
      caseStudies {
        value
        label
      }
    }
  }
`;

export interface BackendTeamMember {
  id: string;
  sort?: number | null;
  memberName?: string | null;
  memberDesignation?: string | null;
  shortDescription?: string | null;
  memberDescription?: string | null;
  memberAvatar?: string | null;
  memberCover?: string | null;
  memberDateOfJoinnng?: string | null;
  slug?: string | null;
  status?: boolean | null;
}

export interface GetAllActiveTeamMemberData {
  getAllActiveTeamMember: BackendTeamMember[];
}

export const ALL_ACTIVE_TEAM_MEMBERS = gql`
  query GetAllActiveTeamMember {
    getAllActiveTeamMember {
      id
      sort
      memberName
      memberDesignation
      shortDescription
      memberDescription
      memberAvatar
      memberCover
      memberDateOfJoinnng
      slug
      status
    }
  }
`;

export interface CategoryOption {
  value?: string | null;
  label?: string | null;
}

export interface ClientKpiItem {
  heading?: string | null;
  number?: string | null;
  text?: string | null;
  subText?: string | null;
}

export interface ClientCaseStudySectionItem {
  heading?: string | null;
  subHeading?: string | null;
  paragraph?: string | null;
}

export interface ClientServiceImpactMetric {
  value?: string | null;
  label?: string | null;
}

export interface ClientServiceImpactItem {
  title?: string | null;
  description?: string | null;
  image?: string | null;
  metrics?: ClientServiceImpactMetric[] | null;
  sections?: ClientCaseStudySectionItem[] | null;
  sliderHeading?: string | null;
  sliderType?: string | null;
  sliderMedia?: ClientSocialSliderItem[] | null;
}

export interface ClientSocialSliderItem {
  mediaType?: string | null;
  url?: string | null;
  thumbnail?: string | null;
  views?: string | null;
  caption?: string | null;
  width?: string | null;
}

export interface ClientSocialWork {
  social?: boolean | null;
  heading?: string | null;
  subHeading?: string | null;
  sliderMedia?: ClientSocialSliderItem[] | null;
  column1Img?: string | null;
  mobile?: string | null;
  column1Img2?: string | null;
  column2Img?: string | null;
  column2Img2?: string | null;
  column2Img3?: string | null;
  column3Img?: string | null;
  column3Img2?: string | null;
  column3Img3?: string | null;
  column3Img4?: string | null;
  column4Img?: string | null;
}

export interface CaseStudyClient {
  id: string;
  projectName?: string | null;
  slug?: string | null;
  projectLogo?: string | null;
  projectLogoTransparent?: string | null;
  blackAndWhiteLogo?: {
    isVisible?: boolean | null;
    logo?: string | null;
  } | null;
  sliderImage?: string | null;
  location?: string | null;
  year?: string | null;
  clientColorTheme?: string | null;
  projectDescription?: string | null;
  landingDescription?: string | null;
  areas?: string | null;
  projectIndustry?: CategoryOption[] | null;
  services?: CategoryOption[] | null;
  tools?: { id?: string | null; label?: string | null }[] | null;
  employeeWork?: CategoryOption[] | null;
  sort?: number | null;
  status?: boolean | null;
  website?: {
    website?: boolean | null;
    websiteUrl?: string | null;
    websiteImgLeft?: string | null;
    websiteImgRight?: string | null;
  } | null;
  social?: ClientSocialWork | null;
  kpi?: {
    kpi?: boolean | null;
    showOnHome?: boolean | null;
    list?: ClientKpiItem[] | null;
  } | null;
  caseStudySections?: {
    caseStudySections?: boolean | null;
    list?: ClientCaseStudySectionItem[] | null;
  } | null;
  servicesImpact?: {
    servicesImpact?: boolean | null;
    heading?: string | null;
    description?: string | null;
    list?: ClientServiceImpactItem[] | null;
  } | null;
  test?: PublicTestimonial | null;
}

export interface GetAllClientsWebData {
  getAllClientsWeb: CaseStudyClient[];
}

export const ALL_CLIENTS_WEB = gql`
  query GetAllClientsWeb {
    getAllClientsWeb {
      id
      projectName
      slug
      projectLogo
      projectLogoTransparent
      blackAndWhiteLogo {
        isVisible
        logo
      }
      sliderImage
      location
      year
      clientColorTheme
      landingDescription
      projectDescription
      areas
      projectIndustry {
        value
        label
      }
      services {
        value
        label
      }
      tools {
        id
        label
      }
      kpi {
        kpi
        showOnHome
        list {
          heading
          number
          text
          subText
        }
      }
      sort
      status
    }
  }
`;

export interface GetSingleClientBySlugData {
  getSingleClientsBySlug: CaseStudyClient | null;
}

export interface GetSingleClientBySlugVars {
  slug: string;
}

export const SINGLE_CLIENT_BY_SLUG = gql`
  query GetSingleClientsBySlug($slug: String) {
    getSingleClientsBySlug(slug: $slug) {
      id
      projectName
      slug
      projectLogo
      projectLogoTransparent
      sliderImage
      projectDescription
      landingDescription
      projectDescription
      areas
      location
      year
      clientColorTheme
      status
      projectIndustry {
        value
        label
      }
      services {
        value
        label
      }
      tools {
        id
        label
      }
      employeeWork {
        value
        label
      }
      website {
        website
        websiteUrl
        websiteImgLeft
        websiteImgRight
      }
      social {
        social
        heading
        subHeading
        sliderMedia {
          mediaType
          url
          thumbnail
          views
          caption
          width
        }
        column1Img
        mobile
        column1Img2
        column2Img
        column2Img2
        column2Img3
        column3Img
        column3Img2
        column3Img3
        column3Img4
        column4Img
      }
      kpi {
        kpi
        showOnHome
        list {
          heading
          number
          text
          subText
        }
      }
      caseStudySections {
        caseStudySections
        list {
          heading
          subHeading
          paragraph
        }
      }
      servicesImpact {
        servicesImpact
        heading
        description
        list {
          title
          description
          image
          metrics {
            value
            label
          }
          sections {
            heading
            subHeading
            paragraph
          }
          sliderHeading
          sliderType
          sliderMedia {
            mediaType
            url
            thumbnail
            views
            caption
            width
          }
        }
      }
      test {
        id
        testimonialName
        testimonialDescription
        testimoniaDesignation
        testimonialImage
        youtubeUrl
      }
    }
  }
`;

export interface BlogAuthorMember {
  id?: string | null;
  memberName?: string | null;
  memberAvatar?: string | null;
  memberCover?: string | null;
  memberDesignation?: string | null;
}

export interface BlogAuthorRole {
  id?: string | null;
  member?: BlogAuthorMember | null;
}

export interface BlogPost {
  id: string;
  slug?: string | null;
  blogTitle?: string | null;
  blogSubTitle?: string | null;
  blogAvatar?: string | null;
  blogDescription?: string | null;
  blogDescriptionHtml?: string | null;
  createdAt?: string | null;
  views?: number | null;
  publish?: boolean | null;
  category?: CategoryOption[] | null;
  blogtags?: { value?: string | null }[] | null;
  author?: BlogAuthorRole[] | null;
  user?: BlogAuthorRole | null;
  seo?: {
    metaDescription?: string | null;
    metaTitle?: string | null;
    keyword?: string[] | null;
  } | null;
}

export interface GetAllPublishedBlogsData {
  getAllPublishedBlog: BlogPost[];
}

export const ALL_PUBLISHED_BLOGS = gql`
  query GetAllPublishedBlog {
    getAllPublishedBlog {
      id
      slug
      blogTitle
      blogSubTitle
      blogAvatar
      blogDescription
      blogDescriptionHtml
      createdAt
      views
      publish
      category {
        value
        label
      }
      author {
        id
        member {
          id
          memberName
          memberAvatar
          memberCover
          memberDesignation
        }
      }
      user {
        id
        member {
          id
          memberName
          memberAvatar
          memberCover
          memberDesignation
        }
      }
    }
  }
`;

export interface GetSingleBlogBySlugData {
  getSingleBlogSlug: BlogPost | null;
}

export interface GetSingleBlogBySlugVars {
  slug: string;
}

export const SINGLE_BLOG_BY_SLUG = gql`
  query GetSingleBlogSlug($slug: String) {
    getSingleBlogSlug(slug: $slug) {
      id
      slug
      blogTitle
      blogSubTitle
      blogAvatar
      blogDescription
      blogDescriptionHtml
      createdAt
      views
      publish
      category {
        value
        label
      }
      blogtags {
        value
      }
      author {
        id
        member {
          id
          memberName
          memberAvatar
          memberCover
          memberDesignation
        }
      }
      user {
        id
        member {
          id
          memberName
          memberAvatar
          memberCover
          memberDesignation
        }
      }
      seo {
        metaDescription
        metaTitle
        keyword
      }
    }
  }
`;

export interface BlogCategoryItem {
  id: string;
  title?: string | null;
}

export interface GetAllBlogCategoryData {
  getAllBlogCategory: BlogCategoryItem[];
}

export const ALL_BLOG_CATEGORIES = gql`
  query GetAllBlogCategory {
    getAllBlogCategory {
      id
      title
    }
  }
`;

export interface CareerJob {
  id: string;
  carrer?: string | null;
}

export interface GetAllCareersData {
  getAllCarrer: CareerJob[];
}

export const ALL_CAREERS = gql`
  query GetAllCarrer {
    getAllCarrer {
      id
      carrer
    }
  }
`;

export interface ServiceCapability {
  id?: string | null;
  label?: string | null;
  description?: string | null;
}

export interface ServiceExpertRef {
  value?: string | null;
  label?: string | null;
}

export interface ServiceParentRef {
  id: string;
  servicesName?: string | null;
  slug?: string | null;
}

export interface ServiceTabItem {
  tabName?: string | null;
  heading?: string | null;
  description?: string | null;
  capabilitiesHeading?: string | null;
  tags?: (string | null)[] | null;
  secondaryHeading?: string | null;
  secondaryDescription?: string | null;
  image?: string | null;
}

export interface ServiceContentVideoItem {
  videoType?: string | null;
  url?: string | null;
  title?: string | null;
}

export interface ServiceContentBlock {
  id?: string | null;
  type?: string | null;
  title?: string | null;
  subTitle?: string | null;
  description?: string | null;
  listStyle?: string | null;
  listItems?: (string | null)[] | null;
  tableHeaders?: (string | null)[] | null;
  tableRows?: ((string | null)[] | null)[] | null;
  tableHtml?: string | null;
  image?: string | null;
  caption?: string | null;
  youtubeUrl?: string | null;
  shortsUrl?: string | null;
  videos?: (ServiceContentVideoItem | null)[] | null;
}

export interface ServiceTrustedBrand {
  value?: string | null;
  label?: string | null;
  logo?: string | null;
}

export interface ServiceFaqItem {
  question?: string | null;
  answer?: string | null;
}

export interface ServiceItemData {
  id: string;
  servicesName?: string | null;
  servicesCover?: string | null;
  servicesVideo?: string | null;
  servicesHeading?: string | null;
  servicesHeading1?: string | null;
  servicesHeading2?: string | null;
  servicesPara1?: string | null;
  servicesPara2?: string | null;
  servicesImg1?: string | null;
  servicesImg2?: string | null;
  servicesAvatar?: string | null;
  svg?: string | null;
  slug?: string | null;
  sort?: string | null;
  status?: boolean | null;
  parentCategory?: ServiceParentRef | null;
  capabilitiesHeading?: string | null;
  capabilitiesSubHeading?: string | null;
  capabilitiesDescription?: string | null;
  capabilities?: ServiceCapability[] | null;
  expert?: ServiceExpertRef[] | null;
  heroHeading?: string | null;
  heroSubHeading?: string | null;
  heroDescription?: string | null;
  heroCtaText?: string | null;
  heroCtaLink?: string | null;
  heroImage?: string | null;
  overviewSection?: {
    enabled?: boolean | null;
    heading?: string | null;
    description?: string | null;
  } | null;
  offeringsSection?: {
    enabled?: boolean | null;
    heading?: string | null;
    description?: string | null;
    items?: {
      icon?: string | null;
      title?: string | null;
      description?: string | null;
    }[] | null;
  } | null;
  platformsSection?: {
    enabled?: boolean | null;
    heading?: string | null;
    description?: string | null;
    items?: {
      title?: string | null;
      description?: string | null;
      points?: (string | null)[] | null;
    }[] | null;
  } | null;
  aiSection?: {
    enabled?: boolean | null;
    heading?: string | null;
    description?: string | null;
    items?: {
      icon?: string | null;
      title?: string | null;
      description?: string | null;
    }[] | null;
  } | null;
  techStackSection?: {
    enabled?: boolean | null;
    heading?: string | null;
    subHeading?: string | null;
    description?: string | null;
    items?: {
      name?: string | null;
      logo?: string | null;
    }[] | null;
  } | null;
  whyChooseSection?: {
    enabled?: boolean | null;
    heading?: string | null;
    description?: string | null;
    ctaText?: string | null;
    ctaLink?: string | null;
  } | null;
  sectionVisibility?: {
    contentBlocks?: boolean | null;
    brands?: boolean | null;
    team?: boolean | null;
    faqs?: boolean | null;
  } | null;
  serviceTabs?: ServiceTabItem[] | null;
  contentBlocks?: ServiceContentBlock[] | null;
  brandsHeading?: string | null;
  brandsSubHeading?: string | null;
  trustedBrands?: ServiceTrustedBrand[] | null;
  teamHeading?: string | null;
  teamSubHeading?: string | null;
  faqHeading?: string | null;
  faqSubHeading?: string | null;
  faqDescription?: string | null;
  faqs?: ServiceFaqItem[] | null;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    keyword?: (string | null)[] | null;
  } | null;
}

export interface GetAllServicesData {
  getAllServices: ServiceItemData[];
}

export const ALL_SERVICES = gql`
  query GetAllServices {
    getAllServices {
      id
      servicesName
      servicesCover
      servicesVideo
      servicesHeading
      servicesHeading1
      servicesHeading2
      servicesPara1
      servicesPara2
      servicesImg1
      servicesImg2
      servicesAvatar
      svg
      slug
      sort
      status
      heroHeading
      heroSubHeading
      heroDescription
      parentCategory {
        id
        servicesName
        slug
      }
      capabilitiesHeading
      capabilitiesSubHeading
      capabilitiesDescription
      capabilities {
        id
        label
        description
      }
      expert {
        value
        label
      }
      trustedBrands {
        value
        label
        logo
      }
    }
  }
`;

export interface GetServiceBySlugVars {
  slug: string;
}

export interface GetServiceBySlugData {
  getServicesBySlug: ServiceItemData | null;
}

export const SERVICE_BY_SLUG = gql`
  query GetServicesBySlug($slug: String!) {
    getServicesBySlug(slug: $slug) {
      id
      servicesName
      servicesAvatar
      servicesCover
      servicesImg1
      servicesHeading
      servicesHeading1
      servicesHeading2
      servicesPara1
      servicesPara2
      slug
      status
      parentCategory {
        id
        servicesName
        slug
      }
      capabilitiesHeading
      capabilitiesSubHeading
      capabilitiesDescription
      capabilities {
        id
        label
        description
      }
      heroHeading
      heroSubHeading
      heroDescription
      heroCtaText
      heroCtaLink
      heroImage
      overviewSection {
        enabled
        heading
        description
      }
      offeringsSection {
        enabled
        heading
        description
        items {
          icon
          title
          description
        }
      }
      platformsSection {
        enabled
        heading
        description
        items {
          title
          description
          points
        }
      }
      aiSection {
        enabled
        heading
        description
        items {
          icon
          title
          description
        }
      }
      techStackSection {
        enabled
        heading
        subHeading
        description
        items {
          name
          logo
        }
      }
      whyChooseSection {
        enabled
        heading
        description
        ctaText
        ctaLink
      }
      sectionVisibility {
        contentBlocks
        brands
        team
        faqs
      }
      serviceTabs {
        tabName
        heading
        description
        capabilitiesHeading
        tags
        secondaryHeading
        secondaryDescription
        image
      }
      contentBlocks {
        id
        type
        title
        subTitle
        description
        listStyle
        listItems
        tableHeaders
        tableRows
        tableHtml
        image
        caption
        youtubeUrl
        shortsUrl
        videos {
          videoType
          url
          title
        }
      }
      brandsHeading
      brandsSubHeading
      trustedBrands {
        value
        label
        logo
      }
      teamHeading
      teamSubHeading
      expert {
        value
        label
      }
      faqHeading
      faqSubHeading
      faqDescription
      faqs {
        question
        answer
      }
      seo {
        metaTitle
        metaDescription
        keyword
      }
    }
  }
`;

export interface GetServicesExpertVars {
  id: string;
}

export interface GetServicesExpertData {
  getServicesExpert: BackendTeamMember[];
}

export const SERVICES_EXPERT = gql`
  query GetServicesExpert($id: ID!) {
    getServicesExpert(id: $id) {
      id
      memberName
      memberAvatar
      memberCover
      memberDesignation
      slug
    }
  }
`;

export interface GetServicesWorkVars {
  id: string;
}

export interface GetServicesWorkData {
  getServicesWork: CaseStudyClient[];
}

export const SERVICES_WORK = gql`
  query GetServicesWork($id: ID!) {
    getServicesWork(id: $id) {
      id
      slug
      projectName
      projectLogo
      projectLogoTransparent
      blackAndWhiteLogo {
        isVisible
        logo
      }
      sliderImage
      clientColorTheme
      landingDescription
      projectDescription
      areas
      projectIndustry {
        label
      }
      services {
        label
      }
      kpi {
        kpi
        showOnHome
        list {
          heading
          number
          text
          subText
        }
      }
    }
  }
`;

export interface ProductHeroSection {
  badge?: string | null;
  title?: string | null;
  image?: string | null;
  paragraph?: string | null;
  secondaryCtaText?: string | null;
  secondaryCtaLink?: string | null;
  note?: string | null;
}

export interface ProductCardContentBlock {
  type?: "description" | "table" | string | null;
  content?: string | null;
  order?: number | null;
}

export interface ProductCardItem {
  title?: string | null;
  description?: string | null;
  tableHtml?: string | null;
  contentBlocks?: (ProductCardContentBlock | null)[] | null;
  tags?: (string | null)[] | null;
  link?: string | null;
  bgColor?: string | null;
}

export interface ProductCardsSection {
  enabled?: boolean | null;
  sidebarHeading?: string | null;
  heading?: string | null;
  subHeading?: string | null;
  description?: string | null;
  list?: ProductCardItem[] | null;
}

export interface ProductSimpleCardItem {
  title?: string | null;
  description?: string | null;
}

export interface ProductHighlightSection {
  enabled?: boolean | null;
  heading?: string | null;
  subHeading?: string | null;
  list?: ProductInfraItem[] | null;
  footerTitle?: string | null;
  footerDescription?: string | null;
}

export interface ProductSimpleGridSection {
  enabled?: boolean | null;
  heading?: string | null;
  subHeading?: string | null;
  list?: ProductSimpleCardItem[] | null;
}

export interface ProductStepItem {
  title?: string | null;
  description?: string | null;
  bgColor?: string | null;
}

export interface ProductStepsSection {
  enabled?: boolean | null;
  heading?: string | null;
  subHeading?: string | null;
  list?: ProductStepItem[] | null;
}

export interface ProductIntegrationItem {
  name?: string | null;
  image?: string | null;
}

export interface ProductIntegrationsSection {
  enabled?: boolean | null;
  heading?: string | null;
  subHeading?: string | null;
  list?: ProductIntegrationItem[] | null;
}

export interface ProductCtaSection {
  enabled?: boolean | null;
  heading?: string | null;
  description?: string | null;
  primaryButtonText?: string | null;
  primaryButtonLink?: string | null;
  secondaryButtonText?: string | null;
  secondaryButtonLink?: string | null;
  note?: string | null;
}

export interface ProductInfraItem {
  title?: string | null;
  description?: string | null;
  tags?: (string | null)[] | null;
}

export interface ProductInfraSection {
  enabled?: boolean | null;
  heading?: string | null;
  subHeading?: string | null;
  description?: string | null;
  list?: ProductInfraItem[] | null;
}

export interface ProductTrustedPartnersSection {
  enabled?: boolean | null;
  heading?: string | null;
  subHeading?: string | null;
  partners?: CaseStudyClient[] | null;
}

export interface ProductFaqItem {
  question?: string | null;
  answer?: string | null;
}

export interface ProductFaqSection {
  enabled?: boolean | null;
  heading?: string | null;
  subHeading?: string | null;
  description?: string | null;
  list?: ProductFaqItem[] | null;
}

export interface ProductKeyFeature {
  title?: string | null;
  svg?: string | null;
  paragraph?: string | null;
}

export interface ProductItemData {
  id: string;
  productName?: string | null;
  logo?: string | null;
  shortDescription?: string | null;
  slug?: string | null;
  status?: boolean | null;
  sort?: number | null;
  cardBgColor?: string | null;
  tags?: (string | null)[] | null;
  platform?: string | null;
  builtFor?: string | null;
  website?: string | null;
  ctaText?: string | null;
  ctaLink?: string | null;
  para?: string | null;
  para2?: string | null;
  image?: {
    laptop?: string | null;
    dashBoard?: string | null;
    mobile?: string | null;
  } | null;
  videos?: {
    videoType?: "youtube" | "short" | "upload" | string | null;
    url?: string | null;
    title?: string | null;
    thumbnail?: string | null;
  }[] | null;
  heroSection?: ProductHeroSection | null;
  cardsSection?: ProductCardsSection | null;
  platformSection?: ProductHighlightSection | null;
  aiSection?: ProductSimpleGridSection | null;
  stepsSection?: ProductStepsSection | null;
  experiencesSection?: ProductSimpleGridSection | null;
  integrationsSection?: ProductIntegrationsSection | null;
  controlSection?: ProductSimpleGridSection | null;
  whySection?: ProductSimpleGridSection | null;
  ctaSection?: ProductCtaSection | null;
  infrastructureSection?: ProductInfraSection | null;
  trustedPartnersSection?: ProductTrustedPartnersSection | null;
  teamSectionHeading?: string | null;
  teamSectionSubHeading?: string | null;
  experts?: BackendTeamMember[] | null;
  keyFeatures?: ProductKeyFeature[] | null;
  faqSection?: ProductFaqSection | null;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    keyword?: (string | null)[] | null;
  } | null;
}

const PRODUCT_FIELDS = `
  id
  productName
  logo
  shortDescription
  slug
  status
  sort
  cardBgColor
  tags
  platform
  builtFor
  website
  ctaText
  ctaLink
  para
  para2
  image {
    laptop
    dashBoard
    mobile
  }
  videos {
    videoType
    url
    title
    thumbnail
  }
  heroSection {
    badge
    title
    image
    paragraph
    secondaryCtaText
    secondaryCtaLink
    note
  }
  cardsSection {
    enabled
    sidebarHeading
    heading
    subHeading
    description
    list {
      title
      description
      tableHtml
      contentBlocks {
        type
        content
        order
      }
      tags
      link
      bgColor
    }
  }
  platformSection {
    enabled
    heading
    subHeading
    list {
      title
      description
      tags
    }
    footerTitle
    footerDescription
  }
  aiSection {
    enabled
    heading
    subHeading
    list {
      title
      description
    }
  }
  stepsSection {
    enabled
    heading
    subHeading
    list {
      title
      description
      bgColor
    }
  }
  experiencesSection {
    enabled
    heading
    subHeading
    list {
      title
      description
    }
  }
  integrationsSection {
    enabled
    heading
    subHeading
    list {
      name
      image
    }
  }
  controlSection {
    enabled
    heading
    subHeading
    list {
      title
      description
    }
  }
  whySection {
    enabled
    heading
    subHeading
    list {
      title
      description
    }
  }
  ctaSection {
    enabled
    heading
    description
    primaryButtonText
    primaryButtonLink
    secondaryButtonText
    secondaryButtonLink
    note
  }
  infrastructureSection {
    enabled
    heading
    subHeading
    description
    list {
      title
      description
      tags
    }
  }
  trustedPartnersSection {
    enabled
    heading
    subHeading
    partners {
      id
      projectName
      projectLogo
      projectLogoTransparent
      blackAndWhiteLogo {
        isVisible
        logo
      }
      sliderImage
      clientColorTheme
      slug
    }
  }
  teamSectionHeading
  teamSectionSubHeading
  experts {
    id
    memberName
    memberDesignation
    memberAvatar
    memberCover
    slug
  }
  keyFeatures {
    title
    svg
    paragraph
  }
  faqSection {
    enabled
    heading
    subHeading
    description
    list {
      question
      answer
    }
  }
`;

export interface GetAllActiveProductsData {
  getAllActiveProduct: ProductItemData[];
}

export const ALL_ACTIVE_PRODUCTS = gql`
  query GetAllActiveProduct {
    getAllActiveProduct {
      ${PRODUCT_FIELDS}
    }
  }
`;

export interface GetProductBySlugVars {
  slug: string;
}

export interface GetProductBySlugData {
  getProductBySlug: ProductItemData | null;
}

export const PRODUCT_BY_SLUG = gql`
  query GetProductBySlug($slug: String!) {
    getProductBySlug(slug: $slug) {
      ${PRODUCT_FIELDS}
      seo {
        metaTitle
        metaDescription
        keyword
      }
    }
  }
`;

export interface EventGalleryImage {
  url: string;
  caption?: string | null;
}

export interface EventVideoItem {
  videoType?: "youtube" | "short" | "upload" | string | null;
  url: string;
  title?: string | null;
  thumbnail?: string | null;
}

export interface EventItemData {
  id: string;
  title: string;
  slug: string;
  category?: string | null;
  eventDate?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  location?: string | null;
  shortDescription?: string | null;
  description?: string | null;
  featuredImage?: string | null;
  galleryImages?: EventGalleryImage[] | null;
  videos?: EventVideoItem[] | null;
  team?: BackendTeamMember[] | null;
  status?: boolean | null;
  sort?: number | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

const EVENT_FIELDS = `
  id
  title
  slug
  category
  eventDate
  startDate
  endDate
  location
  shortDescription
  description
  featuredImage
  galleryImages {
    url
    caption
  }
  videos {
    videoType
    url
    title
    thumbnail
  }
  team {
    id
    memberName
    memberDesignation
    memberAvatar
    slug
    social {
      linkedin
    }
  }
  status
  sort
  createdAt
  updatedAt
`;

export interface GetAllEventsWebVars {
  category?: string;
  search?: string;
}

export interface GetAllEventsWebData {
  getAllEventsWeb: EventItemData[];
}

export const ALL_EVENTS_WEB = gql`
  query GetAllEventsWeb($category: String, $search: String) {
    getAllEventsWeb(category: $category, search: $search) {
      ${EVENT_FIELDS}
    }
  }
`;

export interface GetSingleEventVars {
  id?: string;
  slug?: string;
}

export interface GetSingleEventData {
  getSingleEvent: EventItemData | null;
}

export const SINGLE_EVENT_BY_SLUG = gql`
  query GetSingleEvent($id: ID, $slug: String) {
    getSingleEvent(id: $id, slug: $slug) {
      ${EVENT_FIELDS}
    }
  }
`;

export interface AiSolutionItemData {
  title?: string | null;
  description?: string | null;
}

export interface AiTechItemData {
  name?: string | null;
  logo?: string | null;
}

export interface AiTechCategoryData {
  category?: string | null;
  items?: AiTechItemData[] | null;
}

export interface AiProcessStepData {
  title?: string | null;
  description?: string | null;
}

export interface AiIndustryItemData {
  name?: string | null;
  description?: string | null;
  icon?: string | null;
}

export interface AiFaqItemData {
  question?: string | null;
  answer?: string | null;
}

export interface AiServiceItemData {
  id: string;
  title: string;
  slug: string;
  badge?: string | null;
  shortDescription?: string | null;
  heroHeading?: string | null;
  heroSubHeading?: string | null;
  heroDescription?: string | null;
  heroCtaText?: string | null;
  heroCtaLink?: string | null;
  solutionsHeading?: string | null;
  solutionsSubHeading?: string | null;
  solutions?: AiSolutionItemData[] | null;
  techStackHeading?: string | null;
  techStack?: AiTechCategoryData[] | null;
  processHeading?: string | null;
  process?: AiProcessStepData[] | null;
  industriesHeading?: string | null;
  industries?: AiIndustryItemData[] | null;
  faqHeading?: string | null;
  faqSubHeading?: string | null;
  faqDescription?: string | null;
  faqs?: AiFaqItemData[] | null;
  status?: boolean | null;
  sort?: number | null;
}

const AI_SERVICE_FIELDS = `
  id
  title
  slug
  badge
  shortDescription
  heroHeading
  heroSubHeading
  heroDescription
  heroCtaText
  heroCtaLink
  solutionsHeading
  solutionsSubHeading
  solutions {
    title
    description
  }
  techStackHeading
  techStack {
    category
    items {
      name
      logo
    }
  }
  processHeading
  process {
    title
    description
  }
  industriesHeading
  industries {
    name
    description
    icon
  }
  faqHeading
  faqSubHeading
  faqDescription
  faqs {
    question
    answer
  }
  status
  sort
`;

export interface GetAllAiServicesWebData {
  getAllAiServicesWeb: AiServiceItemData[];
}

export const ALL_AI_SERVICES_WEB = gql`
  query GetAllAiServicesWeb {
    getAllAiServicesWeb {
      ${AI_SERVICE_FIELDS}
    }
  }
`;

export interface GetSingleAiServiceVars {
  id?: string;
  slug?: string;
}

export interface GetSingleAiServiceData {
  getSingleAiService: AiServiceItemData | null;
}

export const SINGLE_AI_SERVICE_BY_SLUG = gql`
  query GetSingleAiService($id: ID, $slug: String) {
    getSingleAiService(id: $id, slug: $slug) {
      ${AI_SERVICE_FIELDS}
    }
  }
`;

export interface AdviserSocial {
  facebook?: string | null;
  instagram?: string | null;
  linkedin?: string | null;
  medium?: string | null;
  portfolio?: string | null;
  twitter?: string | null;
  youtube?: string | null;
}

export interface AdviserItemData {
  id?: string | null;
  name: string;
  slug: string;
  designation?: string | null;
  about?: string | null;
  avatar?: string | null;
  videoUrl?: string | null;
  status?: boolean | null;
  social?: AdviserSocial | null;
}

export interface GetAllActiveAdvisersData {
  getAllActiveAdviser: AdviserItemData[];
}

export const ALL_ACTIVE_ADVISERS = gql`
  query GetAllActiveAdviser {
    getAllActiveAdviser {
      id
      name
      slug
      designation
      about
      avatar
      videoUrl
      status
      social {
        facebook
        instagram
        linkedin
        medium
        portfolio
        twitter
        youtube
      }
    }
  }
`;

export interface GetAdviserBySlugVars {
  slug: string;
}

export interface GetAdviserBySlugData {
  getAdviserActiveBySlug: AdviserItemData | null;
}

export const ADVISER_BY_SLUG = gql`
  query GetAdviserActiveBySlug($slug: String!) {
    getAdviserActiveBySlug(slug: $slug) {
      id
      name
      slug
      designation
      about
      avatar
      videoUrl
      status
      social {
        facebook
        instagram
        linkedin
        medium
        portfolio
        twitter
        youtube
      }
    }
  }
`;




