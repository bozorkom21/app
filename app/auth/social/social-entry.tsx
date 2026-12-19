"use client";

import {useSearchParams} from "next/navigation";
import {parseSocialMode,type SocialProvider} from "../../shared/social-login-model";
import {ProviderConsent} from "./provider-consent";

export function SocialEntry({provider}:{provider:SocialProvider|null}){
 const mode=parseSocialMode(useSearchParams().get("mode"));
 return <ProviderConsent key={(provider??"unsupported")+":"+mode} provider={provider} mode={mode}/>;
}
