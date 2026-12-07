"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import {
  ADD_CONTACTUS_FORM,
  ALL_ACTIVE_TEAM_MEMBERS,
  ALL_CLIENTS_WEB,
  ALL_LOGOS_HOMEPAGE,
  ALL_PUBLISHED_BLOGS,
  PUBLIC_TESTIMONIALS,
  SINGLE_BLOG_BY_SLUG,
  SINGLE_CLIENT_BY_SLUG,
  SUBSCRIBE_NEWSLETTER,
  type AddContactusFormData,
  type AddContactusFormVars,
  type GetAllActiveTeamMemberData,
  type GetAllClientsWebData,
  type GetAllLogoHomePageData,
  type GetAllPublishedBlogsData,
  type GetPublicTestimonialsData,
  type GetSingleBlogBySlugData,
  type GetSingleBlogBySlugVars,
  type GetSingleClientBySlugData,
  type GetSingleClientBySlugVars,
  type NewsLetterData,
  type NewsLetterVars,
} from "../queries";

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

export const useSingleBlogBySlug = (slug: string) =>
  useQuery<GetSingleBlogBySlugData, GetSingleBlogBySlugVars>(
    SINGLE_BLOG_BY_SLUG,
    {
      variables: { slug },
      skip: !slug,
      fetchPolicy: "cache-and-network",
    }
  );

