"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Moon, Sun, Globe, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"
import { useLanguage } from "@/components/language-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type NavLinkItem = { type: "link"; href: string; label: string }
type NavDropdownItem = { type: "dropdown"; label: string; items: { href: string; label: string }[] }
type NavItem = NavLinkItem | NavDropdownItem

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const productCategories = [
    { href: "/#", label: t("software") },
    { href: "/#", label: t("hardware") },
    { href: "/#", label: t("services") },
  ]

  const navItems: NavItem[] = [
    { type: "link", href: "/", label: t("home") },
    { type: "dropdown", label: t("products"), items: productCategories },
    { type: "link", href: "/solutions", label: t("solutions") },
    { type: "link", href: "/blog", label: t("blog") },
    { type: "link", href: "/about", label: t("aboutUs") },
    { type: "link", href: "/career", label: t("career") },
    { type: "link", href: "/faq", label: t("faq") },
    { type: "link", href: "/contact", label: t("contactUs") },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300 dark:text-foreground ${isScrolled ? "bg-[#03045e]/95 backdrop-blur-lg border-b border-white/15 dark:bg-background/80 dark:border-border" : "bg-[#03045e] dark:bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href={`/${language}`} className="flex items-center">
            <img
              src="/TCMINDAI.svg"
              alt="TechnomindAI — Intelligent Solutions"
              className="h-14 w-auto md:h-16"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item, idx) =>
              item.type === "link" ? (
                <Link
                  key={`${item.href}-${idx}`}
                  href={item.href}
                  className="text-sm font-medium text-white/90 hover:text-[#ade8f4] transition-colors dark:text-foreground/80 dark:hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <DropdownMenu key={`dropdown-${idx}`}>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-white/90 hover:text-[#ade8f4] transition-colors dark:text-foreground/80 dark:hover:text-primary">
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48">
                    {item.items.map((cat) => (
                      <DropdownMenuItem key={cat.href} asChild>
                        <Link href={cat.href} className="cursor-pointer">
                          {cat.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ),
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white dark:text-foreground dark:hover:bg-accent dark:hover:text-accent-foreground">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage("en")}>
                  <span className="me-2" aria-hidden="true">🇬🇧</span>
                  <span className="flex-1">English</span>
                  {language === "en" && <span className="ms-3">✓</span>}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("ar")}>
                  <span className="me-2" aria-hidden="true">🇸🇦</span>
                  <span className="flex-1">العربية</span>
                  {language === "ar" && <span className="ms-3">✓</span>}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("tr")}>
                  <span className="me-2" aria-hidden="true">🇹🇷</span>
                  <span className="flex-1">Türkçe</span>
                  {language === "tr" && <span className="ms-3">✓</span>}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white dark:text-foreground dark:hover:bg-accent dark:hover:text-accent-foreground" onClick={toggleTheme}>
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10 hover:text-white dark:text-foreground dark:hover:bg-accent dark:hover:text-accent-foreground lg:hidden"
              onClick={() => setIsMenuOpen((v) => !v)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-white/15 bg-[#03045e]/95 text-white backdrop-blur-lg dark:border-border dark:bg-background/95 dark:text-foreground">
            {navItems.map((item, idx) =>
              item.type === "link" ? (
                <Link
                  key={`${item.href}-${idx}`}
                  href={item.href}
                  className="block py-3 text-sm font-medium text-white/90 hover:text-[#ade8f4] transition-colors dark:text-foreground/80 dark:hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <div key={`dropdown-${idx}`} className="py-3">
                  <div className="text-sm font-medium text-white/90 mb-2 dark:text-foreground/80">{item.label}</div>
                  {item.items.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="block py-2 ps-4 text-sm text-white/70 hover:text-[#ade8f4] transition-colors dark:text-foreground/60 dark:hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              ),
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
