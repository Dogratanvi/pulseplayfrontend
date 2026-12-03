"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import {
  ADD_CONTACTUS_FORM,
  ALL_LOGOS_HOMEPAGE,
  SUBSCRIBE_NEWSLETTER,
  type AddContactusFormData,
  type AddContactusFormVars,
  type GetAllLogoHomePageData,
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

