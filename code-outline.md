<!DOCTYPE html>

<html class="scroll-smooth" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Azure Botanica | Clinical Conservatory Physiotherapy</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;700&amp;family=Manrope:wght@400;500;600;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "secondary-container": "#a4c1ff",
              "secondary-fixed-dim": "#adc7ff",
              "background": "#fdfaf5",
              "on-surface-variant": "#414754",
              "error": "#ba1a1a",
              "inverse-surface": "#2d3039",
              "on-tertiary-container": "#fffbff",
              "on-secondary-fixed": "#001a41",
              "on-secondary": "#ffffff",
              "surface-tint": "#005bc0",
              "on-background": "#181c23",
              "primary-fixed-dim": "#adc7ff",
              "on-primary": "#ffffff",
              "on-surface": "#181c23",
              "on-tertiary-fixed": "#351000",
              "tertiary-fixed": "#ffdbcc",
              "inverse-primary": "#adc7ff",
              "on-tertiary": "#ffffff",
              "surface": "#fdfaf5",
              "surface-variant": "#e0e2ed",
              "outline-variant": "#c1c6d7",
              "tertiary-container": "#c64f00",
              "primary": "#0059bb",
              "surface-container-low": "#f9f7f2",
              "primary-container": "#0070ea",
              "outline": "#717786",
              "secondary": "#405e96",
              "on-tertiary-fixed-variant": "#7c2e00",
              "on-error-container": "#93000a",
              "on-error": "#ffffff",
              "tertiary-fixed-dim": "#ffb695",
              "surface-dim": "#d7d9e5",
              "on-primary-fixed-variant": "#004493",
              "surface-container": "#f4f1eb",
              "surface-bright": "#fdfaf5",
              "on-secondary-container": "#2f4e85",
              "surface-container-highest": "#e0e2ed",
              "tertiary": "#9e3d00",
              "error-container": "#ffdad6",
              "secondary-fixed": "#d8e2ff",
              "on-secondary-fixed-variant": "#26467c",
              "surface-container-lowest": "#ffffff",
              "inverse-on-surface": "#eef0fb",
              "on-primary-fixed": "#001a41",
              "primary-fixed": "#d8e2ff",
              "on-primary-container": "#fefcff",
              "surface-container-high": "#ebe8e0"
            },
            fontFamily: {
              "headline": ["Noto Serif"],
              "body": ["Manrope"],
              "label": ["Manrope"]
            },
            borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .botanical-overlay {
            mix-blend-mode: multiply;
            pointer-events: none;
            animation: drift 20s ease-in-out infinite alternate;
        }
        @keyframes drift {
            0% { transform: scale(1.1) rotate(0deg) translate(0, 0); }
            50% { transform: scale(1.15) rotate(2deg) translate(10px, 10px); }
            100% { transform: scale(1.1) rotate(-1deg) translate(-5px, 5px); }
        }
        .glass-nav {
            backdrop-filter: blur(20px);
        }
        .gradient-cta {
            background: linear-gradient(135deg, #0059bb 0%, #0070ea 100%);
        }
    </style>
</head>
<body class="bg-background text-on-surface font-body selection:bg-secondary-container selection:text-on-secondary-container">
<!-- TopNavBar Navigation Shell -->
<nav class="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm dark:shadow-none">
<div class="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
<div class="font-serif text-2xl font-bold text-blue-800 dark:text-blue-200">
                Azure Botanica
            </div>
<div class="hidden md:flex space-x-8 items-center font-serif text-lg tracking-wide">
<a class="text-blue-700 dark:text-blue-400 border-b-2 border-blue-600 font-semibold transition-colors duration-300" href="#">Services</a>
<a class="text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors duration-300" href="#">Our Team</a>
<a class="text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors duration-300" href="#">Wellness Plans</a>
<a class="text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors duration-300" href="#">Resources</a>
</div>
<button class="gradient-cta text-on-primary px-6 py-2.5 rounded-lg font-semibold tracking-wide shadow-lg shadow-primary/20 hover:opacity-90 transition-all active:scale-[0.98]">
                Book Appointment
            </button>
</div>
</nav>
<main class="pt-24">
<!-- Hero Section -->
<section class="relative min-h-[850px] flex items-center overflow-hidden bg-background">
<div class="absolute inset-0 z-0 flex items-center justify-center">
<img class="w-full h-full object-cover scale-110 opacity-20 botanical-overlay" data-alt="large delicate blue line drawing of a blossom branch filling the background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtXfWk9GSK6ESv8H_4vhjP9ESVN6zaeGfH2sSCtmX2CGwKP1yITIaPgDrnBRr8SMs57OYql4Xte3uKUxHW-U_uEcYTEIKmVxdzL3EeylcU8NYCpfaxUYTL_9pKpjHvyL9_ErBuLaxLdpxt7gGuzCubISPE2UMLphRLBKRP5JFVNcA7R2hjn3C2A0WerYb39AIDCaxDqNC07r8tLHep8tonP1kBz7pG1L-JCLvKicCD7cIy7GHQpz_I3Cvs7ZVa9QidDJLP1vJd8yw"/>
</div>
<div class="container mx-auto px-8 relative z-10">
<div class="max-w-3xl mx-auto text-center md:text-left">
<span class="text-primary font-label font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Scientific Care. Restorative Space.</span>
<h1 class="font-headline text-6xl md:text-9xl text-primary leading-tight mb-8">
                        Restore Your <br/><span class="italic">Movement</span>
</h1>
<p class="text-on-surface-variant text-xl md:text-2xl mb-12 leading-relaxed max-w-2xl">
                        At Azure Botanica, we blend evidence-based clinical practice with a serene environment designed for profound physical recovery and mental tranquility.
                    </p>
<div class="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
<button class="gradient-cta text-on-primary px-10 py-5 rounded-lg font-bold text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform">Start Your Recovery</button>
<button class="px-10 py-5 rounded-lg font-bold text-lg text-primary bg-white border border-primary/10 hover:bg-surface-container transition-colors shadow-sm">View Services</button>
</div>
</div>
</div>
</section>
<!-- Therapy Blocks (Bento Style) -->
<section class="py-24 px-8 bg-surface-container-low">
<div class="max-w-7xl mx-auto">
<div class="mb-16">
<h2 class="font-headline text-4xl text-primary mb-2">Specialized Care</h2>
<div class="h-1 w-20 bg-primary-container rounded-full"></div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<!-- Manual Therapy -->
<div class="group bg-surface-container-lowest p-10 rounded-xl transition-all hover:-translate-y-2 relative overflow-hidden">
<div class="w-14 h-14 rounded-lg bg-primary-container/10 flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-primary text-3xl" data-icon="back_hand">back_hand</span>
</div>
<h3 class="font-headline text-2xl text-on-surface mb-4">Manual Therapy</h3>
<p class="text-on-surface-variant leading-relaxed mb-6">Hands-on techniques including joint mobilization and soft tissue release to restore optimal function.</p>
<a class="text-primary font-bold flex items-center gap-2 group/link" href="#">
                            Learn more <span class="material-symbols-outlined group-hover/link:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
</a>
</div>
<!-- Sports Rehab -->
<div class="group bg-surface-container-lowest p-10 rounded-xl transition-all hover:-translate-y-2 relative overflow-hidden">
<div class="w-14 h-14 rounded-lg bg-primary-container/10 flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-primary text-3xl" data-icon="exercise">exercise</span>
</div>
<h3 class="font-headline text-2xl text-on-surface mb-4">Sports Rehab</h3>
<p class="text-on-surface-variant leading-relaxed mb-6">Advanced athletic conditioning and injury prevention strategies for athletes of all levels.</p>
<a class="text-primary font-bold flex items-center gap-2 group/link" href="#">
                            Learn more <span class="material-symbols-outlined group-hover/link:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
</a>
</div>
<!-- Pelvic Health -->
<div class="group bg-surface-container-lowest p-10 rounded-xl transition-all hover:-translate-y-2 relative overflow-hidden">
<div class="w-14 h-14 rounded-lg bg-primary-container/10 flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-primary text-3xl" data-icon="self_care">self_care</span>
</div>
<h3 class="font-headline text-2xl text-on-surface mb-4">Pelvic Health</h3>
<p class="text-on-surface-variant leading-relaxed mb-6">Specialized therapy focusing on core stability, pelvic floor function, and postpartum recovery.</p>
<a class="text-primary font-bold flex items-center gap-2 group/link" href="#">
                            Learn more <span class="material-symbols-outlined group-hover/link:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
</a>
</div>
</div>
</div>
</section>
<!-- Seniors Section (Horizontal Strip) -->
<section class="bg-primary text-on-primary py-8 overflow-hidden">
<div class="container mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
<div class="flex items-center gap-4">
<span class="material-symbols-outlined text-secondary-container text-4xl" data-icon="elderly">elderly</span>
<div>
<h4 class="font-headline text-xl">Golden Years Program</h4>
<p class="text-secondary-container text-sm">Empowering independence through gentle, targeted mobility training.</p>
</div>
</div>
<div class="flex items-center gap-8">
<div class="bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20">
<span class="font-bold">20% Special Offer</span>
<span class="opacity-80 ml-2">Tuesdays &amp; Thursdays</span>
</div>
<button class="bg-white text-primary px-8 py-2.5 rounded-lg font-bold hover:bg-secondary-fixed transition-colors">Join Program</button>
</div>
</div>
</section>
<!-- Team Section -->
<section class="py-24 px-8 bg-background">
<div class="max-w-5xl mx-auto">
<div class="text-center mb-16">
<h2 class="font-headline text-5xl text-primary mb-6">Clinical Expertise</h2>
<p class="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
                        Our specialized team of experts is dedicated to your long-term wellness and movement goals.
                    </p>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
<!-- Team 1 -->
<div class="group">
<div class="relative mb-8 overflow-hidden rounded-2xl bg-surface-container-high grayscale hover:grayscale-0 transition-all duration-700 shadow-xl">
<img class="w-full aspect-[4/5] object-cover" data-alt="black and white headshot of Dr. Alistair Vaughn" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxB2obgiZx2HR8zTZ39QJqV52L2mXYjOsDz4tFD9ufT9KwzgY_imPioBUapTLYhf7MR-gXIkyaRrk8N49J8hhP6U-4TghnpXSAUeuWOshJ97QKTZTnTa0MZNzC5aix9JFq5gnnDPxSHZjV2PKHxqhhtxw2PG7XUbgapsuxoOTrVZjxemP6huOm3LTIXnnFAANlzfbkKzVL8zOOgDFM41BCQaR7lJ00_aTMU7q8VLOP5xZBYAsqAeXaHaR-2gHsq2X2LmPePXSuOAs"/>
<div class="absolute bottom-6 right-6 flex flex-col gap-3">
<button class="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all transform hover:scale-110">
<span class="material-symbols-outlined text-2xl" data-icon="mail">mail</span>
</button>
<button class="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all transform hover:scale-110">
<span class="material-symbols-outlined text-2xl" data-icon="calendar_today">calendar_today</span>
</button>
</div>
</div>
<h4 class="font-headline text-3xl text-on-surface">Dr. Alistair Vaughn</h4>
<p class="text-primary font-bold text-sm tracking-widest uppercase mb-4">Principal Physiotherapist</p>
<p class="text-on-surface-variant text-lg italic leading-relaxed">Specializing in Sports Pathology &amp; Manual Therapy with over 15 years of clinical experience.</p>
</div>
<!-- Team 2 -->
<div class="group">
<div class="relative mb-8 overflow-hidden rounded-2xl bg-surface-container-high grayscale hover:grayscale-0 transition-all duration-700 shadow-xl">
<img class="w-full aspect-[4/5] object-cover" data-alt="black and white headshot of Sarah Bloom" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGtmMpY3VAch_f5ZKQSW8CDxKBtzEOc5jQFO7_yR6HiSroupj9YP8hbHOwSEeOCtwuFVJCJ4fuX8ChNsaiQluKtqrWV9HHnOy_yOYPqgameAtFRE7CfwqzIZCevaLnHGPmZJSiMXeL8y6jHuZ71X4XMy4ojGT5RbN7dMam3MAQfPMDcSrGEcFH8LqOnVgS5CkjGhovIifD8ejCib5hj8mUCty614BXOlN36FwflsuZ9hc_WRk2SikzOiFnVpvvszHag3NkvW9w-ns"/>
<div class="absolute bottom-6 right-6 flex flex-col gap-3">
<button class="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all transform hover:scale-110">
<span class="material-symbols-outlined text-2xl" data-icon="mail">mail</span>
</button>
<button class="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all transform hover:scale-110">
<span class="material-symbols-outlined text-2xl" data-icon="calendar_today">calendar_today</span>
</button>
</div>
</div>
<h4 class="font-headline text-3xl text-on-surface">Sarah Bloom, MPT</h4>
<p class="text-primary font-bold text-sm tracking-widest uppercase mb-4">Senior Clinician</p>
<p class="text-on-surface-variant text-lg italic leading-relaxed">Lead specialist for Pelvic Health &amp; Post-Natal Recovery, dedicated to personalized female wellness.</p>
</div>
</div>
</div>
</section>
<!-- Map & Contact Section -->
<section class="py-24 px-8 bg-surface-container-low">
<div class="max-w-7xl mx-auto flex flex-col lg:flex-row rounded-2xl overflow-hidden shadow-2xl shadow-primary/5">
<div class="lg:w-1/2 min-h-[450px]">
<img class="w-full h-full object-cover" data-alt="clean minimal city map with blue and white color scheme" data-location="San Francisco" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVszmxPl34Yu_E7eHCVUEjxhoNfzFz-SE2o37A8dw76NdJDGy7TDwQfcZ4Kq6WWUbEe7SHLS7MkW3SQmOZc89wT4-L6xBINs3doE0iTUKcxa9yZep2Z-3UCqOAyRrjrvyEnI3psfJiejoScepq_H0p3YBumjQtZxUDqsjCnBW-oBIaiEkxnY_laDAASQT3Q5L7gfdhTr0hd5fKEmCC3I0127WN87wNwZ2E3rbq7x4LWtxXt7GBiRraBy8oyAuBW2hMoN3CzBkcv64"/>
</div>
<div class="lg:w-1/2 bg-white p-12 md:p-16">
<h2 class="font-headline text-4xl text-primary mb-8">Connect With Us</h2>
<form class="space-y-6">
<div class="grid md:grid-cols-2 gap-6">
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Full Name</label>
<input class="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all" placeholder="John Doe" type="text"/>
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Email Address</label>
<input class="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all" placeholder="john@example.com" type="email"/>
</div>
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Reason for Visit</label>
<select class="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all">
<option>General Assessment</option>
<option>Sports Injury</option>
<option>Post-Surgery Rehab</option>
<option>Other</option>
</select>
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Your Message</label>
<textarea class="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all" placeholder="How can we help you?" rows="4"></textarea>
</div>
<button class="w-full gradient-cta text-on-primary font-bold py-4 rounded-lg shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all" type="submit">
                            Send Inquiry
                        </button>
</form>
</div>
</div>
</section>
</main>
<!-- Footer Shell -->
<footer class="w-full mt-20 bg-slate-50">
<div class="grid grid-cols-1 md:grid-cols-4 gap-8 px-8 py-12 max-w-7xl mx-auto border-t border-slate-200">
<div class="col-span-1 md:col-span-1">
<div class="font-serif text-xl font-semibold text-blue-800 mb-6">Azure Botanica</div>
<p class="font-sans text-sm tracking-tight text-slate-500">
                    Precision physiotherapy integrated with natural recovery principles. Leading with science, healing with care.
                </p>
</div>
<div class="col-span-1">
<h5 class="text-blue-700 font-bold mb-4 uppercase text-xs tracking-widest">Connect</h5>
<ul class="space-y-3 font-sans text-sm tracking-tight">
<li><a class="text-slate-500 hover:text-blue-600 underline transition-all" href="#">Contact Us</a></li>
<li><a class="text-slate-500 hover:text-blue-600 underline transition-all" href="#">Instagram</a></li>
<li><a class="text-slate-500 hover:text-blue-600 underline transition-all" href="#">LinkedIn</a></li>
</ul>
</div>
<div class="col-span-1">
<h5 class="text-blue-700 font-bold mb-4 uppercase text-xs tracking-widest">Legal</h5>
<ul class="space-y-3 font-sans text-sm tracking-tight">
<li><a class="text-slate-500 hover:text-blue-600 underline transition-all" href="#">Privacy Policy</a></li>
<li><a class="text-slate-500 hover:text-blue-600 underline transition-all" href="#">Terms of Service</a></li>
<li><a class="text-slate-500 hover:text-blue-600 underline transition-all" href="#">Accessibility</a></li>
</ul>
</div>
<div class="col-span-1">
<h5 class="text-blue-700 font-bold mb-4 uppercase text-xs tracking-widest">Location</h5>
<p class="text-slate-500 text-sm leading-relaxed">
                    122 Botanical Row,<br/>
                    Suite 400<br/>
                    San Francisco, CA 94103
                </p>
</div>
</div>
<div class="max-w-7xl mx-auto px-8 pb-8 text-center md:text-left">
<p class="font-sans text-sm tracking-tight text-slate-400">© 2024 Clinical Conservatory Physiotherapy. All rights reserved.</p>
</div>
</footer>
</body></html>