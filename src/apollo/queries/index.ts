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
  testimonialName?: string | null;
  testimonialDescription?: string | null;
  testimoniaDesignation?: string | null;
  testimonialImage?: string | null;
  youtubeUrl?: string | null;
  sort?: number | null;
}

export interface GetPublicTestimonialsData {
  getTestimonialClientWeb: PublicTestimonial[];
}

export const PUBLIC_TESTIMONIALS = gql`
  query GetPublicTestimonials {
    getTestimonialClientWeb {
      id
      testimonialName
      testimonialDescription
      testimoniaDesignation
      testimonialImage
      youtubeUrl
      sort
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
}

export interface ClientSocialSliderItem {
  mediaType?: string | null;
  url?: string | null;
  thumbnail?: string | null;
  views?: string | null;
  caption?: string | null;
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
  location?: string | null;
  year?: string | null;
  clientColorTheme?: string | null;
  projectDescription?: string | null;
  landingDescription?: string | null;
  projectIndustry?: CategoryOption[] | null;
  services?: CategoryOption[] | null;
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
      location
      year
      clientColorTheme
      landingDescription
      projectIndustry {
        value
        label
      }
      services {
        value
        label
      }
      kpi {
        kpi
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
      projectDescription
      landingDescription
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


