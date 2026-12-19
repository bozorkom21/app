"use client";

import {AuthResult} from "../auth-result";
import {UiIcon} from "../icons";
import {useDemoCart} from "../../shared/use-demo-cart";
import {cartQuantity} from "../../shared/cart-model";
import {useDemoFavorites} from "../../home/components/use-demo-favorites";
import {SESSION_EXPIRED_FIXTURE,sessionNoticeDestination,sessionNoticeSummary} from "../../shared/session-notice-model";

export function SessionNotice(){
 const cart=useDemoCart();
 const {favorites}=useDemoFavorites();
 const summary=sessionNoticeSummary(cartQuantity(cart),favorites.length);
 return <main className="auth-screen session-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <AuthResult
   {...SESSION_EXPIRED_FIXTURE}
   primary={{...SESSION_EXPIRED_FIXTURE.primary,href:sessionNoticeDestination("signin")}}
   secondary={{...SESSION_EXPIRED_FIXTURE.secondary,href:sessionNoticeDestination("guest")}}
   illustration={<span className="session-illustration"><UiIcon name="lock"/></span>}
   details={<section className="session-summary" aria-label="Your local shopping data">
    <h2><UiIcon name="check"/>Your demo items are kept</h2>
    <dl>
     <div><dt>Cart items</dt><dd>{summary.cart}</dd></div>
     <div><dt>Saved favorites</dt><dd>{summary.favorites}</dd></div>
    </dl>
    <p>Read-only overview of your current demo data.</p>
   </section>}
  />
 </main>;
}
