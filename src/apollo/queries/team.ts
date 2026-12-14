import { gql } from "@apollo/client";

export interface TeamMemberSocial {
  instagram?: string | null;
  linkedin?: string | null;
  facebook?: string | null;
  youtube?: string | null;
  twitter?: string | null;
  medium?: string | null;
  portfolio?: string | null;
  dribble?: string | null;
}

export interface TeamMemberRating {
  imagine?: number | null;
  design?: number | null;
  build?: number | null;
  perform?: number | null;
}

export interface TeamMemberVideo {
  videoType?: string | null;
  url?: string | null;
  title?: string | null;
  thumbnail?: string | null;
}

export interface TeamMemberDetail {
  id: string;
  memberName?: string | null;
  memberDesignation?: string | null;
  memberAvatar?: string | null;
  memberCover?: string | null;
  shortDescription?: string | null;
  memberDescription?: string | null;
  memberDateOfJoinnng?: string | null;
  dreams?: string[] | null;
  interest?: string[] | null;
  certificate?: string[] | null;
  education?: string | null;
  slug?: string | null;
  social?: TeamMemberSocial | null;
  rating?: TeamMemberRating | null;
  videos?: TeamMemberVideo[] | null;
}

export interface GetTeamMemberBySlugData {
  getOneTeamMemberBySlug: TeamMemberDetail | null;
}

export const TEAM_MEMBER_BY_SLUG = gql`
  query GetOneTeamMemberBySlug($slug: String) {
    getOneTeamMemberBySlug(slug: $slug) {
      id
      memberName
      memberDesignation
      memberAvatar
      memberCover
      shortDescription
      memberDescription
      memberDateOfJoinnng
      dreams
      interest
      certificate
      education
      slug
      social {
        instagram
        linkedin
        facebook
        youtube
        twitter
        medium
        portfolio
        dribble
      }
      rating {
        imagine
        design
        build
        perform
      }
      videos {
        videoType
        url
        title
        thumbnail
      }
    }
  }
`;

export interface MemberProject {
  id: string;
  projectName?: string | null;
  projectLogo?: string | null;
  projectLogoTransparent?: string | null;
  clientColorTheme?: string | null;
  slug?: string | null;
}

export interface GetProjectsByMemberData {
  getProjectById: MemberProject[] | null;
}

export const PROJECTS_BY_MEMBER = gql`
  query GetProjectById($id: ID) {
    getProjectById(id: $id) {
      id
      projectName
      projectLogo
      projectLogoTransparent
      clientColorTheme
      slug
    }
  }
`;

export interface MemoryTagPin {
  id?: string | null;
  top?: number | null;
  left?: number | null;
  tag?: {
    id?: string | null;
    memberName?: string | null;
    memberDesignation?: string | null;
    slug?: string | null;
  } | null;
}

export interface MemberMemory {
  id?: string | null;
  image?: string | null;
  caption?: string | null;
  member?: MemoryTagPin[] | null;
}

export interface GetMemoriesByMemberData {
  getTaggedById: MemberMemory[] | null;
}

export const MEMORIES_BY_MEMBER = gql`
  query GetTaggedById($id: ID) {
    getTaggedById(id: $id) {
      id
      image
      caption
      member {
        id
        top
        left
        tag {
          id
          memberName
          memberDesignation
          slug
        }
      }
    }
  }
`;

export interface MemberBlog {
  id?: string | null;
  slug?: string | null;
  blogTitle?: string | null;
  blogAvatar?: string | null;
  createdAt?: string | null;
  category?: { label?: string | null }[] | null;
}

export interface GetBlogsByMemberData {
  getAllBlogByMember: MemberBlog[] | null;
}

export const BLOGS_BY_MEMBER = gql`
  query GetAllBlogByMember($blogAuthor: ID) {
    getAllBlogByMember(blogAuthor: $blogAuthor) {
      id
      slug
      blogTitle
      blogAvatar
      createdAt
      category {
        label
      }
    }
  }
`;

