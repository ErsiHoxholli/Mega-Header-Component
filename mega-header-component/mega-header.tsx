"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Navbar as HeroUINavbar,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import NextLink from "next/link";
import Image from "next/image";

import type { NavItem, MegaHeaderProps } from "./types";

/**
 * MegaHeader — a fixed, glassmorphic navigation bar with a 3-level mega-menu.
 *
 * Features:
 * - Fixed position, always visible on scroll
 * - Single unified blur surface (header + mega-menu are one element)
 * - Mega-menu expands via CSS grid for seamless, flicker-free animation
 * - 3-level hierarchy: categories → subcategories (horizontal) → sub-subcategories (vertical)
 * - Animated brand text with letter-by-letter gradient sweep on mount
 * - Staggered pill entrance animations
 * - Mobile accordion navigation with recursive expand/collapse
 * - Keyboard accessible (Escape to close)
 * - Hover intent with 150ms close delay to prevent flicker
 *
 * Dependencies:
 * - @heroui/navbar, @heroui/button, @heroui/link
 * - framer-motion
 * - next/link, next/image
 * - Tailwind CSS 4
 *
 * All navigation data is passed via props — no hardcoded data, fully CMS-driven.
 */
export const MegaHeader = ({ items, brand, navSettings }: MegaHeaderProps) => {
  const [mounted, setMounted] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect -- hydration-safe mount trigger for animations
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const handleMenuOpen = useCallback((itemId: string) => {
    clearCloseTimer();
    setActiveMenu(itemId);
  }, [clearCloseTimer]);

  const handleMenuClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  }, [clearCloseTimer]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMenu(null);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activeItem = items.find((item) => item.id === activeMenu);
  const hasChildren = activeItem && activeItem.children.length > 0;

  return (
    <>
      {/* Single unified surface — header + mega-menu are one element */}
      <div
        className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl backdrop-saturate-150"
        onMouseLeave={handleMenuClose}
      >
        {/* Top bar — uses HeroUI Navbar but with transparent bg */}
        <HeroUINavbar
          classNames={{
            base: "!bg-transparent !backdrop-blur-none !backdrop-saturate-100 !border-none !shadow-none ![backdrop-filter:none] !transform-none !translate-y-0 !opacity-100 !pointer-events-auto",
            wrapper: "px-10 lg:px-20 !h-[5.5rem]",
          }}
          height="5.5rem"
          maxWidth="full"
          position="static"
          shouldHideOnScroll={false}
        >
          <div className="w-full flex items-center justify-between">
            {/* Left — Brand */}
            <div className="flex items-center shrink-0">
              <NavbarBrand className="gap-2 max-w-fit">
                <NextLink className="flex items-center gap-2.5 overflow-hidden" href="/">
                  {brand.logo?.url && (
                    <motion.div
                      initial={{ opacity: 0, y: -16 }}
                      animate={mounted ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: 0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Image
                        alt={brand.logo.alt || brand.name}
                        className="rounded-sm"
                        height={brand.logo.height || 36}
                        src={brand.logo.url}
                        width={brand.logo.width || 36}
                      />
                    </motion.div>
                  )}
                  <BrandText mounted={mounted} name={brand.name || ""} />
                </NextLink>
              </NavbarBrand>
            </div>

            {/* Center — Navigation pills */}
            <div className="hidden lg:flex items-center gap-2 whitespace-nowrap shrink-0">
              {items.map((item, i) => {
                const isActive = activeMenu === item.id;
                const hasKids = item.children.length > 0;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: -16 }}
                    animate={mounted ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + i * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onMouseEnter={() => hasKids ? handleMenuOpen(item.id) : setActiveMenu(null)}
                  >
                    <NextLink
                      className={`
                        relative px-5 py-2.5 rounded-full text-[15px] font-medium transition-all duration-200
                        flex items-center gap-1.5
                        ${isActive
                          ? "text-white [background:linear-gradient(135deg,#d42a3c_25%,#8b2fc0_60%,#2544d4)] shadow-md"
                          : "text-zinc-700 hover:text-white hover:[background:linear-gradient(135deg,#d42a3c_25%,#8b2fc0_60%,#2544d4)] hover:shadow-md"
                        }
                      `}
                      href={item.href}
                      target={item.target}
                    >
                      {item.label}
                      {hasKids && (
                        <svg
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${isActive ? "rotate-180" : ""}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          viewBox="0 0 24 24"
                        >
                          <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </NextLink>
                  </motion.div>
                );
              })}
            </div>

            {/* Right — CTA buttons */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <Button
                as={Link}
                className="text-sm font-medium text-white border-0 px-6 py-2.5 rounded-full [background:linear-gradient(135deg,#d42a3c_25%,#8b2fc0_60%,#2544d4)] shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/30 transition-shadow"
                href={navSettings.downloadUrl}
                radius="full"
                startContent={
                  <svg
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
                variant="flat"
              >
                {navSettings.downloadLabel}
              </Button>
              <Button
                as={Link}
                className="text-sm font-normal px-6 py-2.5 rounded-full border-zinc-200 text-zinc-700 hover:bg-zinc-100 transition-colors"
                href="/login"
                radius="full"
                variant="bordered"
                startContent={
                  <svg
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              >
                Sign In
              </Button>
            </div>

            {/* Mobile — hamburger */}
            <div className="sm:hidden shrink-0">
              <NavbarMenuToggle />
            </div>
          </div>

          {/* Mobile menu */}
          <NavbarMenu>
            <div className="mx-4 mt-2 flex flex-col gap-2">
              {items.map((item) => (
                <MobileNavItem key={item.id} item={item} depth={0} />
              ))}
              <NavbarMenuItem>
                <Link color="primary" href="/login" size="lg">
                  Sign In
                </Link>
              </NavbarMenuItem>
            </div>
          </NavbarMenu>
        </HeroUINavbar>

        {/* Mega-menu content — expands inside the same surface via CSS grid */}
        <div
          className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ gridTemplateRows: hasChildren ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <div className="mx-auto px-10 lg:px-20 pb-8 pt-3">
              {activeItem && (
                <div className="grid gap-10" style={{ gridTemplateColumns: `repeat(${activeItem.children.length}, minmax(0, 1fr))` }}>
                  {activeItem.children.map((subcategory) => (
                    <div key={subcategory.id} className="min-w-0">
                      <NextLink
                        href={subcategory.href}
                        target={subcategory.target}
                        className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-zinc-900 hover:text-primary transition-colors mb-3 group"
                      >
                        <span className="text-zinc-900 bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#d42a3c] group-hover:via-[#8b2fc0] group-hover:to-[#2544d4] transition-all">
                          {subcategory.label}
                        </span>
                        <svg
                          className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                        >
                          <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </NextLink>

                      {subcategory.children.length > 0 && (
                        <ul className="space-y-1.5">
                          {subcategory.children.map((subSub) => (
                            <li key={subSub.id}>
                              <NextLink
                                href={subSub.href}
                                target={subSub.target}
                                className="text-sm text-zinc-500 hover:text-zinc-900 hover:font-[500] transition-all block py-0.5"
                              >
                                {subSub.label}
                              </NextLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Overlay to close mega-menu on click outside */}
      {hasChildren && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setActiveMenu(null)}
        />
      )}
    </>
  );
};

/* ── Mobile accordion nav item ───────────────────────────── */

function MobileNavItem({ item, depth }: { item: NavItem; depth: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const hasKids = item.children.length > 0;

  return (
    <NavbarMenuItem>
      <div style={{ paddingLeft: `${depth * 16}px` }}>
        <div className="flex items-center justify-between">
          <Link
            color="foreground"
            href={item.href}
            size={depth === 0 ? "lg" : "md"}
            target={item.target}
            className={depth > 0 ? "text-default-500" : "font-medium"}
          >
            {item.label}
          </Link>
          {hasKids && (
            <button
              type="button"
              className="p-2 -mr-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg
                className={`w-4 h-4 text-default-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
        <AnimatePresence>
          {hasKids && isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-1 space-y-1">
                {item.children.map((child) => (
                  <MobileNavItem key={child.id} item={child} depth={depth + 1} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </NavbarMenuItem>
  );
}

/* ── Brand text with letter animation ─────────────────────── */

function BrandText({ name, mounted }: { name: string; mounted: boolean }) {
  const [activeLetter, setActiveLetter] = useState(-1);
  const letterInterval = 150;
  const holdTime = 300;

  useEffect(() => {
    if (!mounted) return;
    const letters = name.split("");
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    letters.forEach((_, i) => {
      timeouts.push(
        setTimeout(() => setActiveLetter(i), 900 + i * letterInterval),
      );
    });
    timeouts.push(
      setTimeout(
        () => setActiveLetter(-1),
        900 + letters.length * letterInterval + holdTime,
      ),
    );

    return () => timeouts.forEach(clearTimeout);
  }, [mounted, name]);

  return (
    <span className="font-bold text-xl flex">
      {name.split("").map((char, i) => (
        <motion.span
          key={i}
          className={
            activeLetter === i
              ? "bg-clip-text text-transparent bg-gradient-to-r from-[#d42a3c] via-[#8b2fc0] to-[#2544d4]"
              : "text-inherit"
          }
          initial={{ opacity: 0, y: 12 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.35,
            delay: 0.9 + i * (letterInterval / 1000),
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}
