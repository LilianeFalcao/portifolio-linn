"use client";

import * as React from "react"

import Image from "next/image";
import Hero_Bg from "@/assets/hero-bg.png"
import Hero_Bg_Mob from "@/assets/hero-bg-mobile.png"
import linnCommerce from "@/assets/linnCommerce.png"
import TheOwl from "@/assets/TheOwlHouse.png"
import runas from "@/assets/Runas.png"
import jornadaL from "@/assets/jornada.png"
import Bambole from "@/assets/bambole.jpg"
import linkedin from "@/assets/linkedin.svg"
import PequenosPassos from "@/assets/PequenosPassos_Login.png"

import {
  SectionInicial, 
  Titulo, 
  Subtitulo, 
} from "@/components/MainIndex/styles"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"

import StatusBadge from "@/components/statusBadge";
import Skills from "@/components/skills";
import MenuLateral from "@/components/asideMenuBar";

const projetos = [
  {
    id: 1,
    titulo: "Runas do Abismo",
    descricao: "Desenvolvido para um trabalho de Matemática do 1º ano do Ensino Médio, jogo usando matemática básica.",
    imagem: runas,
    tags: ["Next.js", "Tailwind-CSS"],
    github: "https://github.com/LilianeFalcao/RunasDoAbismo",
    deploy: "https://runas-do-abismo.vercel.app/"
  },
  {
    id: 2,
    titulo: "Jornada do Leitor",
    descricao: "Projeto desenvolvido para matéria de Programação Web no curso de Bacharelado em sistemas de Informação. É um site para acompanhamento de progresso de leitura para mangás.",
    imagem: jornadaL,
    tags: ["Next.js", "FastAPI", "Tailwind-CSS", "TypeScript"],
    github: "https://github.com/LilianeFalcao/JornadaDoLeitor_Nextjs",
    deploy: "https://jornada-do-leitor-nextjs.vercel.app/"
  },
  {
    id: 3,
    titulo: "E-Commerce",
    descricao: "E-commerce front-end desenvolvido para estudos de React.js.",
    imagem: linnCommerce,
    tags: ["ReactJS","HTML", "CSS", "JavaScript", "Tailwind-CSS"],
    github: "https://github.com/LilianeFalcao/LinnComerce.git",
  },
  {
    id: 4,
    titulo: "Landing Page",
    descricao: "Landing Page desenvolvida para a animação The Owl House do Disney Channel.",
    imagem: TheOwl,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/LilianeFalcao/LandingPageTheOwlHouse.git",
    deploy: "https://lilianefalcao.github.io/LandingPageTheOwlHouse/"
  },
];

const desenvolvimento = [
  {
    id: 1,
    titulo: "Bambolê - App",
    descricao: "Iniciativa de Alana Lopes Matos (UFS) em conjunto com minha autoria, estabelecemos o app Bambolê como solução móvel.",
    imagem: Bambole,
    tags: ["React-Native", "Expo", "SQLite", "Supabase", "Offline-First"],
    github: "https://github.com/LilianeFalcao/labAplicacoesMoveis",
    deploy: "https://github.com/LilianeFalcao/labAplicacoesMoveis/releases/tag/v1.0.0",
    portfolioParceira: "https://msha.ke/piitulas",
    contatoParceira: "https://www.linkedin.com/in/alana-lopes-581366312/"
  },
  {
    id: 2,
    titulo: "Projeto PequenosPassos - Sistema de Gestão para Psicologia Infantil",
    descricao: "Desenvolvimento de um ecossistema de software Bi-Frontal (Painel Administrativo e Portal dos Pais), para modernizar a gestão administrativa e financeira de uma clínica real de psicologia infantil. O sistema foi projetado em duas frentes: um painel de controle robusto para a profissional gerenciar prontuários, agendas e faturas, e um portal móvel seguro e intuitivo para que os pais acompanhem laudos, históricos de presença e realizem pagamentos.",
    imagem:  PequenosPassos,
    tags: ["Next.js", "SupaBase", "Tailwind-CSS", "TypeScript", "Vercel Cron Jobs"],
  }
];

export default function Home() {
  return (
    <>
    <MenuLateral /> 
      <main className="overflow-x-hidden">
      <SectionInicial
            className="
              md:px-20 lg:px-24
              relative min-h-screen
              flex flex-col
              items-center justify-end
              md:justify-center md:items-start
              px-6 md:px-20 lg:px-32
              pb-16 md:pb-0
              overflow-hidden
            "
          >
          {/* Background Mobile */}
          <div className="absolute inset-0 md:hidden -z-10">
            <Image
              src={Hero_Bg_Mob}
              alt=""
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Background Desktop */}
          <div className="absolute inset-0 hidden md:block -z-10 bg-[#ececec]">
            <Image
              src={Hero_Bg}
              alt=""
              fill
              priority
              className="object-cover object-right"
            />
          </div>
            {/* Container Unificado de Texto e Botões */}
            <div
              className="
                z-10
                flex flex-col
                items-center md:items-start
                w-full
                mb-16 md:mb-0
              "
            >

              <div className="w-full max-w-[520px]">
                <Titulo className="text-center md:text-left text-white md:text-[#1a1a1a]">
                  Linn de <br />
                  Oliveira <br />
                  Falcão
                </Titulo>

                <Subtitulo className="mt-1 mb-3 text-center md:text-left text-white/80 md:text-[#333] text-lg md:text-2xl font-medium">
                  Full stack Developer
                </Subtitulo>
              </div>

              <div className="flex justify-center md:justify-start">
                <StatusBadge />
              </div>

              {/* Bloco de Botões */}
              <div
                className="
                  mt-8
                  flex flex-col
                  items-center md:items-start
                  gap-4
                  w-full
                  md:w-fit
                "
              >
                
                <a
                  href="mailto:falcao.licontato@gmail.com"
                  target="_blank"
                  className="w-full md:w-fit"
                >
                  <button
                    className="
                      w-full md:w-[220px]
                      h-[50px]
                      rounded-[10px]
                      bg-[#5C1D25]
                      text-white
                      font-bold
                      transition-all
                      hover:scale-105
                      cursor-pointer
                      shadow-lg
                    "
                  >
                    Contate-me
                  </button>
                </a>

                <a
                  href="/Curriculo.pdf"
                  download="Curriculo_Liliane_Oliveira_Falcao.pdf"
                  className="w-full md:w-fit"
                >
                  <button
                    className="
                      w-full md:w-[220px]
                      h-[50px]
                      rounded-[10px]
                      border-2 border-[#5C1D25]
                      text-[#5C1D25]
                      bg-transparent
                      font-bold
                      transition-all duration-300
                      hover:bg-[#5C1D25]
                      hover:text-white
                      hover:scale-105
                      cursor-pointer
                    "
                  >
                    Currículo
                  </button>
                </a>
              </div>
            </div>

            {/* Mouse Scroll */}
            <div className="absolute bottom-10 right-10 hidden lg:flex flex-col items-center gap-2">
              <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
              </div>

              <span className="text-white/80 text-[10px] uppercase tracking-[0.2em] font-bold">
                Scroll
              </span>
            </div>
          </SectionInicial>

        {/* SEÇÃO SOBRE */}
        <section className="flex flex-col items-center bg-[#ececec] py-16 px-6">
          <div className="max-w-4xl w-full px-4 md:px-0">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[#5C1D25] uppercase tracking-wider">
                Sobre Mim
              </h2>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-[#5C1D25] to-transparent" />
            </div>

            <div className="text-slate-700 leading-relaxed text-justify md:text-lg mb-12 space-y-6">
              <p>
                Tenho formação <span className="font-semibold text-slate-900">Técnica em Informática</span> e sou <span className="font-semibold text-slate-900">graduando em Sistemas de Informação</span> na <span className="text-[#5C1D25] font-bold"> Universidade Federal de Ciência e Inovação: UFCI-MG (Campus Varginha)</span>. 
                Minha trajetória na tecnologia começou durante a formação técnica, quando desenvolvi meus primeiros projetos e construí uma base em programação e desenvolvimento de software.              </p>
              <p>
                Possuo experiência no desenvolvimento de aplicações web e APIs REST, trabalhando com diferentes tecnologias e ferramentas. Também aplico práticas de engenharia de software, como testes unitários e desenvolvimento orientado por especificações e testes, buscando construir soluções organizadas, confiáveis e de fácil manutenção.
              </p>
              <p>
                Tenho especial interesse na intersecção entre <span className="text-[#5C1D25] font-bold">desenvolvimento FullStack</span> e o 
                <span className="text-[#5C1D25] font-bold"> design de interfaces (UX/UI)</span>, combinando conhecimentos técnicos e atenção à experiência do usuário para criar soluções digitais funcionais e intuitivas.
              </p>
            </div>
            <Skills />
          </div>
        </section>
        {/* SEÇÃO PROJETOS */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          
          {/* CABEÇALHO: PROJETOS EM DESENVOLVIMENTO */}
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#5C1D25] uppercase tracking-wider">
              Projetos em Desenvolvimento
            </h2>
            <div className="h-[2px] flex-1 bg-gradient-to-r from-[#5C1D25] to-transparent" />
          </div>          
          
              {/* GRID: PROJETOS EM DESENVOLVIMENTO */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {desenvolvimento.map((items) => (
                  <Card key={items.id} className="overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 border-slate-200">
                    <div className="relative h-52 w-full">
                      <Image src={items.imagem} alt={items.titulo} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                    </div>
                    
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xl">{items.titulo}</CardTitle>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {items.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md uppercase font-bold border border-slate-200">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </CardHeader>
                    
                    <CardContent className="flex-grow">
                      <CardDescription className="text-slate-600">{items.descricao}</CardDescription>
                    </CardContent>
                    
                    {/* FOOTER ALTERADO COM A SEÇÃO DA PARCEIRA */}
                    <CardFooter className="flex flex-col gap-3 pt-4">
                      
                      {/* Seção Exclusiva da Parceira (Alana) */}
                      {items.contatoParceira && (
                        <div className="flex flex-col gap-2 w-full bg-slate-50 p-3 rounded-lg border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-500 uppercase text-center tracking-wider">
                            Co-criadora: Alana Lopes Matos
                          </span>
                          <div className="flex gap-2 w-full">
                            <Button 
                              className="w-full bg-[#5C1D25] hover:opacity-90 transition-opacity text-white text-xs h-9" 
                              asChild
                            >
                              <a href={items.contatoParceira} target="_blank" rel="noreferrer">
                                <Image src={linkedin} alt="linkedin icon" width={17} height={17} className="opacity-90 invert" />
                                Contate Alana
                              </a>
                            </Button>
                            
                            {items.portfolioParceira && (
                              <Button 
                                variant="outline" 
                                className="w-full border-[#5C1D25] text-[#5C1D25] hover:bg-[#5C1D25] hover:text-white transition-colors text-xs h-9" 
                                asChild
                              >
                                <a href={items.portfolioParceira} target="_blank" rel="noreferrer">
                                  Portfólio
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Seção de Links do Projeto (Demo e GitHub) */}
                      <div className="flex gap-3 w-full mt-1">
                        {items.deploy && (
                          <Button 
                            className="w-full bg-slate-800 hover:bg-slate-700 transition-colors text-white" 
                            asChild
                          >
                            <a href={items.deploy} target="_blank" rel="noreferrer">Ver Demo</a>
                          </Button>
                        )}
                        
                        {items.github && (
                          <Button variant="outline" className="w-full border-slate-300" asChild>
                            <a href={items.github} target="_blank" rel="noreferrer">GitHub</a>
                          </Button>
                        )}
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              {/* CABEÇALHO: PROJETOS DESENVOLVIDOS */}
              <div className="flex items-center gap-4 mb-12 mt-16">
                <h2 className="text-3xl md:text-4xl font-bold text-[#5C1D25] uppercase tracking-wider">
                  Projetos Desenvolvidos
                </h2>
                <div className="h-[2px] flex-1 bg-gradient-to-r from-[#5C1D25] to-transparent" />
              </div>          
              
              {/* GRID: PROJETOS DESENVOLVIDOS */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projetos.map((projeto) => (
                  <Card key={projeto.id} className="overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 border-slate-200">
                    <div className="relative h-52 w-full">
                      <Image src={projeto.imagem} alt={projeto.titulo} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                    </div>
                    
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xl">{projeto.titulo}</CardTitle>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {projeto.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md uppercase font-bold border border-slate-200">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </CardHeader>
                    
                    <CardContent className="flex-grow">
                      <CardDescription className="text-slate-600">{projeto.descricao}</CardDescription>
                    </CardContent>
                    
                    <CardFooter className="flex justify-between gap-4 pt-4">
                      <Button variant="outline" className="w-full border-slate-300" asChild>
                        <a href={projeto.github} target="_blank" rel="noreferrer">GitHub</a>
                      </Button>
                      {projeto.deploy && (
                        <Button className="w-full bg-[#5C1D25] hover:opacity-90 transition-opacity text-white" asChild>
                          <a href={projeto.deploy} target="_blank" rel="noreferrer">Ver Demo</a>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </section>

        {/* Seção de Contatos */}
        <section className="flex flex-col items-center bg-[#ececec] py-20 px-6">
          <div className="flex items-center gap-4 mb-12 w-full max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#5C1D25] uppercase tracking-wider">Contato</h2>
            <div className="h-[2px] flex-1 bg-gradient-to-r from-[#5C1D25] to-transparent" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#5C1D25]"> Vamos conversar?</h3>
              <p className="text-slate-600 text-justify">
                Estou em busca de oportunidades de estágio e desenvolvimento júnior, além de novos desafios e colaborações em projetos de tecnologia.
              </p>
              <p className="text-slate-600 text-justify">
                Entre em contato para trocar ideias, conhecer meus projetos ou conversar sobre possíveis oportunidades!  
              </p>
            </div>
            <div className="flex flex-col justify-center gap-4">
              <a href="mailto:falcao.licontato@gmail.com" target="_blank"
                className="flex items-center gap-3 p-4 bg-white border-l-4 border-[#5C1D25] rounded-r-lg shadow-sm hover:translate-x-2 transition-transform">
                <span className="font-bold text-[#5C1D25]">Email:</span>
                <span className="text-slate-700 font-medium">falcao.licontato@gmail.com</span>
              </a>
              <a 
                href="https://wa.me/5535987053757" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-white border-l-4 border-[#5C1D25] rounded-r-lg shadow-sm hover:translate-x-2 transition-transform"
                >
                <span className="font-bold text-[#5C1D25]">Tel/Whatsapp:</span>
                <span className="text-slate-700 font-medium">Clique aqui e vá ao Whatsapp</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col items-center gap-3 py-12 px-6 text-center border-t border-slate-200 bg-[#5C1D25]">
        <div className="w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-slate-300 to-transparent mb-4" />
        <h2 className="text-[10px] uppercase tracking-[0.3em] text-white font-bold">
          Técnico em Informática
        </h2>
        <h1 
          suppressHydrationWarning 
          className="text-sm text-white/80">
          <span className="font-semibold text-white/80">Linn</span> © 2026 Todos os direitos reservados.
        </h1>
        <h1 className="text-xs text-white/70 italic">
          Desenvolvido utilizando: 
          <span className="not-italic font-bold text-[#C84C58] ml-1 drop-shadow-sm">Next.js</span> 
          <span className="mx-2 text-white/30">•</span>
          <span className="not-italic font-bold text-[#C84C58] drop-shadow-sm">Tailwind CSS</span>
        </h1>
      </footer>
    </>
  );
}