"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import {
  ADD_CONTACTUS_FORM,
  ADVISER_BY_SLUG,
  ALL_ACTIVE_ADVISERS,
  ALL_ACTIVE_TEAM_MEMBERS,
  ALL_BLOG_CATEGORIES,
  ALL_CAREERS,
  ALL_CLIENTS_WEB,
  ALL_LOGOS_HOMEPAGE,
  GET_LOGO_SLIDER,
  ALL_ACTIVE_PRODUCTS,
  ALL_AI_SERVICES_WEB,
  ALL_EVENTS_WEB,
  ALL_PUBLISHED_BLOGS,
  ALL_SERVICES,
  PRODUCT_BY_SLUG,
  PUBLIC_TESTIMONIALS,
  SERVICE_BY_SLUG,
  SERVICES_EXPERT,
  SERVICES_WORK,
  SINGLE_AI_SERVICE_BY_SLUG,
  SINGLE_BLOG_BY_SLUG,
  SINGLE_CLIENT_BY_SLUG,
  SINGLE_EVENT_BY_SLUG,
  SUBSCRIBE_NEWSLETTER,
  type AddContactusFormData,
  type AddContactusFormVars,
  type GetAdviserBySlugData,
  type GetAdviserBySlugVars,
  type GetAllActiveAdvisersData,
  type GetAllActiveProductsData,
  type GetAllActiveTeamMemberData,
  type GetAllAiServicesWebData,
  type GetAllBlogCategoryData,
  type GetAllCareersData,
  type GetAllClientsWebData,
  type GetAllEventsWebData,
  type GetAllEventsWebVars,
  type GetAllLogoHomePageData,
  type GetLogoSliderData,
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
  type GetSingleAiServiceData,
  type GetSingleAiServiceVars,
  type GetSingleBlogBySlugData,
  type GetSingleBlogBySlugVars,
  type GetSingleClientBySlugData,
  type GetSingleClientBySlugVars,
  type GetSingleEventData,
  type GetSingleEventVars,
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
    fetchPolicy: "cache-first",
  });

export const useLogoSlider = () =>
  useQuery<GetLogoSliderData>(GET_LOGO_SLIDER, {
    fetchPolicy: "cache-and-network",
  });

export const useAddContactusForm = () =>
  useMutation<AddContactusFormData, AddContactusFormVars>(ADD_CONTACTUS_FORM);

export const useNewsLetter = () =>
  useMutation<NewsLetterData, NewsLetterVars>(SUBSCRIBE_NEWSLETTER);

export const usePublicTestimonials = () =>
  useQuery<GetPublicTestimonialsData>(PUBLIC_TESTIMONIALS, {
    fetchPolicy: "cache-first",
  });

export const useAllActiveTeamMember = () =>
  useQuery<GetAllActiveTeamMemberData>(ALL_ACTIVE_TEAM_MEMBERS, {
    fetchPolicy: "cache-first",
  });

export const useAllClientsWeb = () =>
  useQuery<GetAllClientsWebData>(ALL_CLIENTS_WEB, {
    fetchPolicy: "cache-first",
  });

export const useSingleClientBySlug = (slug: string) =>
  useQuery<GetSingleClientBySlugData, GetSingleClientBySlugVars>(
    SINGLE_CLIENT_BY_SLUG,
    {
      variables: { slug },
      skip: !slug,
      fetchPolicy: "cache-first",
    }
  );

export const useAllPublishedBlogs = () =>
  useQuery<GetAllPublishedBlogsData>(ALL_PUBLISHED_BLOGS, {
    fetchPolicy: "cache-first",
  });

export const useAllBlogCategory = () =>
  useQuery<GetAllBlogCategoryData>(ALL_BLOG_CATEGORIES, {
    fetchPolicy: "cache-first",
  });

export const useSingleBlogBySlug = (slug: string) =>
  useQuery<GetSingleBlogBySlugData, GetSingleBlogBySlugVars>(
    SINGLE_BLOG_BY_SLUG,
    {
      variables: { slug },
      skip: !slug,
      fetchPolicy: "cache-first",
    }
  );

export const useAllCareers = () =>
  useQuery<GetAllCareersData>(ALL_CAREERS, {
    fetchPolicy: "cache-first",
  });

export const useAllServices = () =>
  useQuery<GetAllServicesData>(ALL_SERVICES, {
    fetchPolicy: "cache-first",
  });

export const useServiceBySlug = (slug: string) =>
  useQuery<GetServiceBySlugData, GetServiceBySlugVars>(SERVICE_BY_SLUG, {
    variables: { slug },
    skip: !slug,
    fetchPolicy: "cache-first",
  });

export const useServicesExpert = (id?: string | null) =>
  useQuery<GetServicesExpertData, GetServicesExpertVars>(SERVICES_EXPERT, {
    variables: { id: id || "" },
    skip: !id,
    fetchPolicy: "cache-first",
  });

export const useServicesWork = (id?: string | null) =>
  useQuery<GetServicesWorkData, GetServicesWorkVars>(SERVICES_WORK, {
    variables: { id: id || "" },
    skip: !id,
    fetchPolicy: "cache-first",
  });

export const useAllActiveProducts = () =>
  useQuery<GetAllActiveProductsData>(ALL_ACTIVE_PRODUCTS, {
    fetchPolicy: "cache-first",
  });

export const useProductBySlug = (slug: string) =>
  useQuery<GetProductBySlugData, GetProductBySlugVars>(PRODUCT_BY_SLUG, {
    variables: { slug },
    skip: !slug,
    fetchPolicy: "cache-first",
  });


export const useTeamMemberBySlug = (slug: string) =>
  useQuery<GetTeamMemberBySlugData>(TEAM_MEMBER_BY_SLUG, {
    variables: { slug },
    skip: !slug,
    fetchPolicy: "cache-first",
  });

export const useProjectsByMember = (id?: string | null) =>
  useQuery<GetProjectsByMemberData>(PROJECTS_BY_MEMBER, {
    variables: { id: id || "" },
    skip: !id,
    fetchPolicy: "cache-first",
  });

export const useMemoriesByMember = (id?: string | null) =>
  useQuery<GetMemoriesByMemberData>(MEMORIES_BY_MEMBER, {
    variables: { id: id || "" },
    skip: !id,
    fetchPolicy: "cache-first",
  });

export const useBlogsByMember = (id?: string | null) =>
  useQuery<GetBlogsByMemberData>(BLOGS_BY_MEMBER, {
    variables: { blogAuthor: id || "" },
    skip: !id,
    fetchPolicy: "cache-first",
  });

export const useAllEventsWeb = (variables?: GetAllEventsWebVars) =>
  useQuery<GetAllEventsWebData, GetAllEventsWebVars>(ALL_EVENTS_WEB, {
    variables,
    fetchPolicy: "cache-and-network",
  });

export const useSingleEventBySlug = (slug: string) =>
  useQuery<GetSingleEventData, GetSingleEventVars>(SINGLE_EVENT_BY_SLUG, {
    variables: { slug },
    skip: !slug,
    fetchPolicy: "cache-and-network",
  });

export const useAllAiServicesWeb = () =>
  useQuery<GetAllAiServicesWebData>(ALL_AI_SERVICES_WEB, {
    fetchPolicy: "cache-first",
  });

export const useSingleAiServiceBySlug = (slug: string) =>
  useQuery<GetSingleAiServiceData, GetSingleAiServiceVars>(
    SINGLE_AI_SERVICE_BY_SLUG,
    {
      variables: { slug },
      skip: !slug,
      fetchPolicy: "cache-first",
    }
  );

export const useAllActiveAdvisers = () =>
  useQuery<GetAllActiveAdvisersData>(ALL_ACTIVE_ADVISERS, {
    fetchPolicy: "cache-first",
  });

export const useAdviserBySlug = (slug: string) =>
  useQuery<GetAdviserBySlugData, GetAdviserBySlugVars>(ADVISER_BY_SLUG, {
    variables: { slug },
    skip: !slug,
    fetchPolicy: "cache-first",
  });
