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

