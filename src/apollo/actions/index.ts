"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import {
  ADD_CONTACTUS_FORM,
  ALL_ACTIVE_TEAM_MEMBERS,
  ALL_BLOG_CATEGORIES,
  ALL_CAREERS,
  ALL_CLIENTS_WEB,
  ALL_LOGOS_HOMEPAGE,
  ALL_ACTIVE_PRODUCTS,
  ALL_PUBLISHED_BLOGS,
  ALL_SERVICES,
  PRODUCT_BY_SLUG,
  PUBLIC_TESTIMONIALS,
  SERVICE_BY_SLUG,
  SERVICES_EXPERT,
  SERVICES_WORK,
  SINGLE_BLOG_BY_SLUG,
  SINGLE_CLIENT_BY_SLUG,
  SUBSCRIBE_NEWSLETTER,
  type AddContactusFormData,
  type AddContactusFormVars,
  type GetAllActiveProductsData,
  type GetAllActiveTeamMemberData,
  type GetAllBlogCategoryData,
  type GetAllCareersData,
  type GetAllClientsWebData,
  type GetAllLogoHomePageData,
  type GetAllPublishedBlogsData,
  type GetAllServicesData,
  type GetProductBySlugData,
  type GetProductBySlugVars,
  type GetPublicTestimonialsData,
  type GetServiceBySlugData,
  type GetServiceBySlugVars,
  type GetServicesExpertData,
  type GetServicesExpertVars,
  type GetServicesWorkData,
  type GetServicesWorkVars,
  type GetSingleBlogBySlugData,
  type GetSingleBlogBySlugVars,
  type GetSingleClientBySlugData,
  type GetSingleClientBySlugVars,
  type NewsLetterData,
  type NewsLetterVars,
} from "../queries";
import {
  BLOGS_BY_MEMBER,
  MEMORIES_BY_MEMBER,
  PROJECTS_BY_MEMBER,
  TEAM_MEMBER_BY_SLUG,
  type GetBlogsByMemberData,
  type GetMemoriesByMemberData,
  type GetProjectsByMemberData,
  type GetTeamMemberBySlugData,
} from "../queries/team";

export const useAllLogoHomePage = () =>
  useQuery<GetAllLogoHomePageData>(ALL_LOGOS_HOMEPAGE, {
    fetchPolicy: "cache-and-network",
  });

export const useAddContactusForm = () =>
  useMutation<AddContactusFormData, AddContactusFormVars>(ADD_CONTACTUS_FORM);

export const useNewsLetter = () =>
  useMutation<NewsLetterData, NewsLetterVars>(SUBSCRIBE_NEWSLETTER);

export const usePublicTestimonials = () =>
  useQuery<GetPublicTestimonialsData>(PUBLIC_TESTIMONIALS, {
    fetchPolicy: "cache-and-network",
  });

export const useAllActiveTeamMember = () =>
  useQuery<GetAllActiveTeamMemberData>(ALL_ACTIVE_TEAM_MEMBERS, {
    fetchPolicy: "cache-and-network",
  });

export const useAllClientsWeb = () =>
  useQuery<GetAllClientsWebData>(ALL_CLIENTS_WEB, {
    fetchPolicy: "cache-and-network",
  });

export const useSingleClientBySlug = (slug: string) =>
  useQuery<GetSingleClientBySlugData, GetSingleClientBySlugVars>(
    SINGLE_CLIENT_BY_SLUG,
    {
      variables: { slug },
      skip: !slug,
      fetchPolicy: "cache-and-network",
    }
  );

export const useAllPublishedBlogs = () =>
  useQuery<GetAllPublishedBlogsData>(ALL_PUBLISHED_BLOGS, {
    fetchPolicy: "cache-and-network",
  });

export const useAllBlogCategory = () =>
  useQuery<GetAllBlogCategoryData>(ALL_BLOG_CATEGORIES, {
    fetchPolicy: "cache-and-network",
  });

export const useSingleBlogBySlug = (slug: string) =>
  useQuery<GetSingleBlogBySlugData, GetSingleBlogBySlugVars>(
    SINGLE_BLOG_BY_SLUG,
    {
      variables: { slug },
      skip: !slug,
      fetchPolicy: "cache-and-network",
    }
  );

export const useAllCareers = () =>
  useQuery<GetAllCareersData>(ALL_CAREERS, {
    fetchPolicy: "cache-and-network",
  });

export const useAllServices = () =>
  useQuery<GetAllServicesData>(ALL_SERVICES, {
    fetchPolicy: "cache-and-network",
  });

export const useServiceBySlug = (slug: string) =>
  useQuery<GetServiceBySlugData, GetServiceBySlugVars>(SERVICE_BY_SLUG, {
    variables: { slug },
    skip: !slug,
    fetchPolicy: "cache-and-network",
  });

export const useServicesExpert = (id?: string | null) =>
  useQuery<GetServicesExpertData, GetServicesExpertVars>(SERVICES_EXPERT, {
    variables: { id: id || "" },
    skip: !id,
    fetchPolicy: "cache-and-network",
  });

export const useServicesWork = (id?: string | null) =>
  useQuery<GetServicesWorkData, GetServicesWorkVars>(SERVICES_WORK, {
    variables: { id: id || "" },
    skip: !id,
    fetchPolicy: "cache-and-network",
  });

export const useAllActiveProducts = () =>
  useQuery<GetAllActiveProductsData>(ALL_ACTIVE_PRODUCTS, {
    fetchPolicy: "cache-and-network",
  });

export const useProductBySlug = (slug: string) =>
  useQuery<GetProductBySlugData, GetProductBySlugVars>(PRODUCT_BY_SLUG, {
    variables: { slug },
    skip: !slug,
    fetchPolicy: "cache-and-network",
  });


export const useTeamMemberBySlug = (slug: string) =>
  useQuery<GetTeamMemberBySlugData>(TEAM_MEMBER_BY_SLUG, {
    variables: { slug },
    skip: !slug,
    fetchPolicy: "cache-and-network",
  });

export const useProjectsByMember = (id?: string | null) =>
  useQuery<GetProjectsByMemberData>(PROJECTS_BY_MEMBER, {
    variables: { id: id || "" },
    skip: !id,
    fetchPolicy: "cache-and-network",
  });

export const useMemoriesByMember = (id?: string | null) =>
  useQuery<GetMemoriesByMemberData>(MEMORIES_BY_MEMBER, {
    variables: { id: id || "" },
    skip: !id,
    fetchPolicy: "cache-and-network",
  });

export const useBlogsByMember = (id?: string | null) =>
  useQuery<GetBlogsByMemberData>(BLOGS_BY_MEMBER, {
    variables: { blogAuthor: id || "" },
    skip: !id,
    fetchPolicy: "cache-and-network",
  });
