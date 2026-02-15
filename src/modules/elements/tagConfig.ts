export const tagConfig: Record<string, any> = {
  header: {
    tag: "header",
    className: "w-full bg-white shadow-sm py-4 px-6 sticky top-0 z-50 border-b border-gray-200",
    children: [
      {
        tag: "div",
        className: "max-w-7xl mx-auto flex items-center justify-between",
        children: [
          {
            tag: "div",
            className: "flex items-center gap-2",
            children: [
              {
                tag: "div",
                className: "w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center",
                children: [
                  {
                    tag: "span",
                    text: "🚀",
                    className: "text-xl"
                  }
                ]
              },
              {
                tag: "h1",
                text: "YourBrand",
                className: "text-2xl font-bold text-gray-900",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "nav",
            className: "hidden md:flex items-center gap-8",
            children: [
              {
                tag: "a",
                text: "Features",
                className: "text-gray-600 hover:text-gray-900 transition-colors cursor-pointer font-medium",
                meta: { editable: true }
              },
              {
                tag: "a",
                text: "Pricing",
                className: "text-gray-600 hover:text-gray-900 transition-colors cursor-pointer font-medium",
                meta: { editable: true }
              },
              {
                tag: "a",
                text: "About",
                className: "text-gray-600 hover:text-gray-900 transition-colors cursor-pointer font-medium",
                meta: { editable: true }
              },
              {
                tag: "a",
                text: "Contact",
                className: "text-gray-600 hover:text-gray-900 transition-colors cursor-pointer font-medium",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "div",
            className: "flex items-center gap-4",
            children: [
              {
                tag: "button",
                text: "Sign In",
                className: "px-4 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors",
                meta: { editable: true }
              },
              {
                tag: "button",
                text: "Get Started",
                className: "px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-sm",
                meta: { editable: true }
              }
            ]
          }
        ]
      }
    ]
  },

  hero: {
    tag: "section",
    className: "w-full min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center px-6 py-20 relative overflow-hidden",
    children: [
      {
        tag: "div",
        className: "absolute inset-0 bg-black/10"
      },
      {
        tag: "div",
        className: "max-w-6xl mx-auto text-center text-white z-10",
        children: [
          {
            tag: "div",
            className: "inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-6",
            children: [
              {
                tag: "span",
                text: "✨ New features available now",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "h1",
            text: "Build Something Amazing Today",
            className: "text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight",
            meta: { editable: true }
          },
          {
            tag: "p",
            text: "Create stunning landing pages in minutes with our drag-and-drop builder. No coding required, just pure creativity.",
            className: "text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto leading-relaxed",
            meta: { editable: true }
          },
          {
            tag: "div",
            className: "flex flex-col sm:flex-row gap-4 justify-center items-center mb-12",
            children: [
              {
                tag: "button",
                text: "Start Free Trial",
                className: "px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:scale-105",
                meta: { editable: true }
              },
              {
                tag: "button",
                text: "Watch Demo",
                className: "px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "div",
            className: "flex items-center justify-center gap-8 text-sm text-white/80",
            children: [
              {
                tag: "div",
                className: "flex items-center gap-2",
                children: [
                  {
                    tag: "span",
                    text: "✓",
                    className: "text-green-300 font-bold"
                  },
                  {
                    tag: "span",
                    text: "No credit card required",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "flex items-center gap-2",
                children: [
                  {
                    tag: "span",
                    text: "✓",
                    className: "text-green-300 font-bold"
                  },
                  {
                    tag: "span",
                    text: "14-day free trial",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "flex items-center gap-2",
                children: [
                  {
                    tag: "span",
                    text: "✓",
                    className: "text-green-300 font-bold"
                  },
                  {
                    tag: "span",
                    text: "Cancel anytime",
                    meta: { editable: true }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  features: {
    tag: "section",
    className: "w-full py-24 px-6 bg-white",
    children: [
      {
        tag: "div",
        className: "max-w-7xl mx-auto",
        children: [
          {
            tag: "div",
            className: "text-center mb-20",
            children: [
              {
                tag: "div",
                className: "inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4",
                children: [
                  {
                    tag: "span",
                    text: "FEATURES",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "h2",
                text: "Everything You Need to Succeed",
                className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                meta: { editable: true }
              },
              {
                tag: "p",
                text: "Powerful features designed to help you build, launch, and grow your business faster than ever before.",
                className: "text-xl text-gray-600 max-w-2xl mx-auto",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "div",
            className: "grid md:grid-cols-3 gap-8 mb-16",
            children: [
              {
                tag: "div",
                className: "p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1",
                children: [
                  {
                    tag: "div",
                    className: "w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl mb-5 flex items-center justify-center shadow-lg",
                    children: [
                      {
                        tag: "span",
                        text: "⚡",
                        className: "text-3xl"
                      }
                    ]
                  },
                  {
                    tag: "h3",
                    text: "Lightning Fast",
                    className: "text-2xl font-bold text-gray-900 mb-3",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Build and deploy your landing pages in minutes with our intuitive drag-and-drop interface. No technical skills required.",
                    className: "text-gray-600 leading-relaxed",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1",
                children: [
                  {
                    tag: "div",
                    className: "w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl mb-5 flex items-center justify-center shadow-lg",
                    children: [
                      {
                        tag: "span",
                        text: "🎨",
                        className: "text-3xl"
                      }
                    ]
                  },
                  {
                    tag: "h3",
                    text: "Fully Customizable",
                    className: "text-2xl font-bold text-gray-900 mb-3",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Customize every element to perfectly match your brand identity. Colors, fonts, layouts - everything is in your control.",
                    className: "text-gray-600 leading-relaxed",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "p-8 bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1",
                children: [
                  {
                    tag: "div",
                    className: "w-14 h-14 bg-gradient-to-br from-pink-600 to-orange-600 rounded-xl mb-5 flex items-center justify-center shadow-lg",
                    children: [
                      {
                        tag: "span",
                        text: "📱",
                        className: "text-3xl"
                      }
                    ]
                  },
                  {
                    tag: "h3",
                    text: "Responsive Design",
                    className: "text-2xl font-bold text-gray-900 mb-3",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Your pages look perfect on every device. From mobile phones to desktop screens, we've got you covered.",
                    className: "text-gray-600 leading-relaxed",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "p-8 bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1",
                children: [
                  {
                    tag: "div",
                    className: "w-14 h-14 bg-gradient-to-br from-green-600 to-teal-600 rounded-xl mb-5 flex items-center justify-center shadow-lg",
                    children: [
                      {
                        tag: "span",
                        text: "📊",
                        className: "text-3xl"
                      }
                    ]
                  },
                  {
                    tag: "h3",
                    text: "Advanced Analytics",
                    className: "text-2xl font-bold text-gray-900 mb-3",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Track your performance with detailed analytics. Understand what works and optimize for better conversions.",
                    className: "text-gray-600 leading-relaxed",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "p-8 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1",
                children: [
                  {
                    tag: "div",
                    className: "w-14 h-14 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl mb-5 flex items-center justify-center shadow-lg",
                    children: [
                      {
                        tag: "span",
                        text: "🔒",
                        className: "text-3xl"
                      }
                    ]
                  },
                  {
                    tag: "h3",
                    text: "Enterprise Security",
                    className: "text-2xl font-bold text-gray-900 mb-3",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Bank-level security with SSL encryption, regular backups, and 99.9% uptime guarantee for peace of mind.",
                    className: "text-gray-600 leading-relaxed",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "p-8 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1",
                children: [
                  {
                    tag: "div",
                    className: "w-14 h-14 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-xl mb-5 flex items-center justify-center shadow-lg",
                    children: [
                      {
                        tag: "span",
                        text: "🔌",
                        className: "text-3xl"
                      }
                    ]
                  },
                  {
                    tag: "h3",
                    text: "Easy Integrations",
                    className: "text-2xl font-bold text-gray-900 mb-3",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Connect with your favorite tools. From email marketing to CRM systems, integrate everything seamlessly.",
                    className: "text-gray-600 leading-relaxed",
                    meta: { editable: true }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  pricing: {
    tag: "section",
    className: "w-full py-24 px-6 bg-gradient-to-b from-gray-50 to-white",
    children: [
      {
        tag: "div",
        className: "max-w-7xl mx-auto",
        children: [
          {
            tag: "div",
            className: "text-center mb-16",
            children: [
              {
                tag: "div",
                className: "inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-semibold mb-4",
                children: [
                  {
                    tag: "span",
                    text: "PRICING",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "h2",
                text: "Simple, Transparent Pricing",
                className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                meta: { editable: true }
              },
              {
                tag: "p",
                text: "Choose the perfect plan for your needs. All plans include a 14-day free trial.",
                className: "text-xl text-gray-600 max-w-2xl mx-auto",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "div",
            className: "grid md:grid-cols-3 gap-8 max-w-6xl mx-auto",
            children: [
              // Starter Plan
              {
                tag: "div",
                className: "bg-white p-8 rounded-2xl border-2 border-gray-200 hover:border-blue-600 transition-all hover:shadow-xl",
                children: [
                  {
                    tag: "div",
                    className: "mb-6",
                    children: [
                      {
                        tag: "h3",
                        text: "Starter",
                        className: "text-2xl font-bold text-gray-900 mb-2",
                        meta: { editable: true }
                      },
                      {
                        tag: "p",
                        text: "Perfect for individuals",
                        className: "text-gray-600",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "div",
                    className: "mb-8",
                    children: [
                      {
                        tag: "span",
                        text: "$29",
                        className: "text-5xl font-bold text-gray-900",
                        meta: { editable: true }
                      },
                      {
                        tag: "span",
                        text: "/month",
                        className: "text-gray-600 ml-2",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "ul",
                    className: "space-y-4 mb-8",
                    children: [
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-gray-700",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-green-600 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "5 Landing Pages",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-gray-700",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-green-600 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Basic Analytics",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-gray-700",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-green-600 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Email Support",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-gray-700",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-green-600 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Mobile Responsive",
                            meta: { editable: true }
                          }
                        ]
                      }
                    ]
                  },
                  {
                    tag: "button",
                    text: "Get Started",
                    className: "w-full py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors",
                    meta: { editable: true }
                  }
                ]
              },

              // Professional Plan (Popular)
              {
                tag: "div",
                className: "bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-2xl border-2 border-blue-600 transform md:scale-105 shadow-2xl relative",
                children: [
                  {
                    tag: "div",
                    className: "absolute -top-4 left-1/2 transform -translate-x-1/2",
                    children: [
                      {
                        tag: "div",
                        className: "px-4 py-1 bg-yellow-400 text-gray-900 rounded-full text-sm font-bold",
                        text: "MOST POPULAR",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "div",
                    className: "mb-6",
                    children: [
                      {
                        tag: "h3",
                        text: "Professional",
                        className: "text-2xl font-bold text-white mb-2",
                        meta: { editable: true }
                      },
                      {
                        tag: "p",
                        text: "Best for growing businesses",
                        className: "text-white/90",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "div",
                    className: "mb-8",
                    children: [
                      {
                        tag: "span",
                        text: "$79",
                        className: "text-5xl font-bold text-white",
                        meta: { editable: true }
                      },
                      {
                        tag: "span",
                        text: "/month",
                        className: "text-white/80 ml-2",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "ul",
                    className: "space-y-4 mb-8",
                    children: [
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-white",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-yellow-300 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Unlimited Pages",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-white",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-yellow-300 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Advanced Analytics",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-white",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-yellow-300 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Priority Support",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-white",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-yellow-300 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Custom Domain",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-white",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-yellow-300 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "A/B Testing",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-white",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-yellow-300 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Team Collaboration",
                            meta: { editable: true }
                          }
                        ]
                      }
                    ]
                  },
                  {
                    tag: "button",
                    text: "Get Started",
                    className: "w-full py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg",
                    meta: { editable: true }
                  }
                ]
              },

              // Enterprise Plan
              {
                tag: "div",
                className: "bg-white p-8 rounded-2xl border-2 border-gray-200 hover:border-blue-600 transition-all hover:shadow-xl",
                children: [
                  {
                    tag: "div",
                    className: "mb-6",
                    children: [
                      {
                        tag: "h3",
                        text: "Enterprise",
                        className: "text-2xl font-bold text-gray-900 mb-2",
                        meta: { editable: true }
                      },
                      {
                        tag: "p",
                        text: "For large organizations",
                        className: "text-gray-600",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "div",
                    className: "mb-8",
                    children: [
                      {
                        tag: "span",
                        text: "Custom",
                        className: "text-5xl font-bold text-gray-900",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "ul",
                    className: "space-y-4 mb-8",
                    children: [
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-gray-700",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-green-600 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Everything in Pro",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-gray-700",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-green-600 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Dedicated Support",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-gray-700",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-green-600 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "Custom Integrations",
                            meta: { editable: true }
                          }
                        ]
                      },
                      {
                        tag: "li",
                        className: "flex items-start gap-3 text-gray-700",
                        children: [
                          {
                            tag: "span",
                            text: "✓",
                            className: "text-green-600 font-bold text-xl"
                          },
                          {
                            tag: "span",
                            text: "SLA Guarantee",
                            meta: { editable: true }
                          }
                        ]
                      }
                    ]
                  },
                  {
                    tag: "button",
                    text: "Contact Sales",
                    className: "w-full py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors",
                    meta: { editable: true }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  testimonials: {
    tag: "section",
    className: "w-full py-24 px-6 bg-white",
    children: [
      {
        tag: "div",
        className: "max-w-7xl mx-auto",
        children: [
          {
            tag: "div",
            className: "text-center mb-16",
            children: [
              {
                tag: "div",
                className: "inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-semibold mb-4",
                children: [
                  {
                    tag: "span",
                    text: "TESTIMONIALS",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "h2",
                text: "Loved by Teams Worldwide",
                className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                meta: { editable: true }
              },
              {
                tag: "p",
                text: "Join thousands of happy customers who are building amazing landing pages with our platform.",
                className: "text-xl text-gray-600 max-w-2xl mx-auto",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "div",
            className: "grid md:grid-cols-3 gap-8",
            children: [
              // Testimonial 1
              {
                tag: "div",
                className: "bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl hover:shadow-xl transition-all",
                children: [
                  {
                    tag: "div",
                    className: "flex gap-1 mb-6",
                    children: Array(5).fill(null).map(() => ({
                      tag: "span",
                      text: "⭐",
                      className: "text-yellow-500 text-xl"
                    }))
                  },
                  {
                    tag: "p",
                    text: "This tool completely transformed how we build landing pages. The drag-and-drop interface is incredibly intuitive and powerful. We've increased our conversion rate by 40%!",
                    className: "text-gray-700 mb-6 text-lg leading-relaxed",
                    meta: { editable: true }
                  },
                  {
                    tag: "div",
                    className: "flex items-center gap-4",
                    children: [
                      {
                        tag: "div",
                        className: "w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl",
                        children: [
                          {
                            tag: "span",
                            text: "SJ"
                          }
                        ]
                      },
                      {
                        tag: "div",
                        children: [
                          {
                            tag: "p",
                            text: "Sarah Johnson",
                            className: "font-bold text-gray-900 text-lg",
                            meta: { editable: true }
                          },
                          {
                            tag: "p",
                            text: "Marketing Director at TechCorp",
                            className: "text-gray-600 text-sm",
                            meta: { editable: true }
                          }
                        ]
                      }
                    ]
                  }
                ]
              },

              // Testimonial 2
              {
                tag: "div",
                className: "bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl hover:shadow-xl transition-all",
                children: [
                  {
                    tag: "div",
                    className: "flex gap-1 mb-6",
                    children: Array(5).fill(null).map(() => ({
                      tag: "span",
                      text: "⭐",
                      className: "text-yellow-500 text-xl"
                    }))
                  },
                  {
                    tag: "p",
                    text: "Best investment we made this year. Our conversion rates have doubled since switching to this platform. The analytics features alone are worth the price!",
                    className: "text-gray-700 mb-6 text-lg leading-relaxed",
                    meta: { editable: true }
                  },
                  {
                    tag: "div",
                    className: "flex items-center gap-4",
                    children: [
                      {
                        tag: "div",
                        className: "w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-xl",
                        children: [
                          {
                            tag: "span",
                            text: "MC"
                          }
                        ]
                      },
                      {
                        tag: "div",
                        children: [
                          {
                            tag: "p",
                            text: "Michael Chen",
                            className: "font-bold text-gray-900 text-lg",
                            meta: { editable: true }
                          },
                          {
                            tag: "p",
                            text: "CEO at StartupCo",
                            className: "text-gray-600 text-sm",
                            meta: { editable: true }
                          }
                        ]
                      }
                    ]
                  }
                ]
              },

              // Testimonial 3
              {
                tag: "div",
                className: "bg-gradient-to-br from-pink-50 to-orange-50 p-8 rounded-2xl hover:shadow-xl transition-all",
                children: [
                  {
                    tag: "div",
                    className: "flex gap-1 mb-6",
                    children: Array(5).fill(null).map(() => ({
                      tag: "span",
                      text: "⭐",
                      className: "text-yellow-500 text-xl"
                    }))
                  },
                  {
                    tag: "p",
                    text: "The drag-and-drop builder is a game changer. We launched 10 campaigns in a week! The templates are beautiful and the customization options are endless.",
                    className: "text-gray-700 mb-6 text-lg leading-relaxed",
                    meta: { editable: true }
                  },
                  {
                    tag: "div",
                    className: "flex items-center gap-4",
                    children: [
                      {
                        tag: "div",
                        className: "w-14 h-14 bg-gradient-to-br from-pink-600 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl",
                        children: [
                          {
                            tag: "span",
                            text: "ER"
                          }
                        ]
                      },
                      {
                        tag: "div",
                        children: [
                          {
                            tag: "p",
                            text: "Emily Rodriguez",
                            className: "font-bold text-gray-900 text-lg",
                            meta: { editable: true }
                          },
                          {
                            tag: "p",
                            text: "Growth Manager at ScaleUp",
                            className: "text-gray-600 text-sm",
                            meta: { editable: true }
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },

          {
            tag: "div",
            className: "mt-16 text-center",
            children: [
              {
                tag: "div",
                className: "flex justify-center items-center gap-8 flex-wrap",
                children: [
                  {
                    tag: "div",
                    className: "text-center",
                    children: [
                      {
                        tag: "p",
                        text: "10,000+",
                        className: "text-4xl font-bold text-gray-900 mb-2",
                        meta: { editable: true }
                      },
                      {
                        tag: "p",
                        text: "Happy Customers",
                        className: "text-gray-600",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "div",
                    className: "text-center",
                    children: [
                      {
                        tag: "p",
                        text: "4.9/5",
                        className: "text-4xl font-bold text-gray-900 mb-2",
                        meta: { editable: true }
                      },
                      {
                        tag: "p",
                        text: "Average Rating",
                        className: "text-gray-600",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "div",
                    className: "text-center",
                    children: [
                      {
                        tag: "p",
                        text: "99.9%",
                        className: "text-4xl font-bold text-gray-900 mb-2",
                        meta: { editable: true }
                      },
                      {
                        tag: "p",
                        text: "Uptime",
                        className: "text-gray-600",
                        meta: { editable: true }
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  cta: {
    tag: "section",
    className: "w-full py-24 px-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden",
    children: [
      {
        tag: "div",
        className: "absolute inset-0 bg-black/10"
      },
      {
        tag: "div",
        className: "max-w-4xl mx-auto text-center relative z-10",
        children: [
          {
            tag: "h2",
            text: "Ready to Transform Your Business?",
            className: "text-4xl md:text-6xl font-bold text-white mb-6 leading-tight",
            meta: { editable: true }
          },
          {
            tag: "p",
            text: "Join thousands of teams building beautiful, high-converting landing pages. Start your free trial today - no credit card required.",
            className: "text-xl md:text-2xl mb-10 text-white/95 max-w-3xl mx-auto leading-relaxed",
            meta: { editable: true }
          },
          {
            tag: "div",
            className: "flex flex-col sm:flex-row gap-4 justify-center items-center mb-8",
            children: [
              {
                tag: "button",
                text: "Start Free Trial",
                className: "px-10 py-5 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition-all shadow-2xl hover:scale-105 text-lg",
                meta: { editable: true }
              },
              {
                tag: "button",
                text: "Schedule a Demo",
                className: "px-10 py-5 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-all text-lg",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "div",
            className: "flex flex-wrap items-center justify-center gap-6 text-white/90",
            children: [
              {
                tag: "div",
                className: "flex items-center gap-2",
                children: [
                  {
                    tag: "span",
                    text: "✓",
                    className: "text-green-300 font-bold text-xl"
                  },
                  {
                    tag: "span",
                    text: "No credit card required",
                    className: "font-medium",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "flex items-center gap-2",
                children: [
                  {
                    tag: "span",
                    text: "✓",
                    className: "text-green-300 font-bold text-xl"
                  },
                  {
                    tag: "span",
                    text: "14-day free trial",
                    className: "font-medium",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "flex items-center gap-2",
                children: [
                  {
                    tag: "span",
                    text: "✓",
                    className: "text-green-300 font-bold text-xl"
                  },
                  {
                    tag: "span",
                    text: "Cancel anytime",
                    className: "font-medium",
                    meta: { editable: true }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  footer: {
    tag: "footer",
    className: "w-full bg-gray-900 text-white py-16 px-6",
    children: [
      {
        tag: "div",
        className: "max-w-7xl mx-auto",
        children: [
          {
            tag: "div",
            className: "grid md:grid-cols-5 gap-12 mb-12",
            children: [
              {
                tag: "div",
                className: "md:col-span-2",
                children: [
                  {
                    tag: "div",
                    className: "flex items-center gap-2 mb-4",
                    children: [
                      {
                        tag: "div",
                        className: "w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center",
                        children: [
                          {
                            tag: "span",
                            text: "🚀",
                            className: "text-xl"
                          }
                        ]
                      },
                      {
                        tag: "h3",
                        text: "YourBrand",
                        className: "text-2xl font-bold",
                        meta: { editable: true }
                      }
                    ]
                  },
                  {
                    tag: "p",
                    text: "Building the future of landing pages, one pixel at a time. Empowering businesses to create stunning web experiences without code.",
                    className: "text-gray-400 leading-relaxed mb-6",
                    meta: { editable: true }
                  },
                  {
                    tag: "div",
                    className: "flex gap-4",
                    children: [
                      {
                        tag: "a",
                        className: "w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
                        children: [
                          {
                            tag: "span",
                            text: "𝕏",
                            className: "text-lg font-bold"
                          }
                        ]
                      },
                      {
                        tag: "a",
                        className: "w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
                        children: [
                          {
                            tag: "span",
                            text: "in",
                            className: "text-lg font-bold"
                          }
                        ]
                      },
                      {
                        tag: "a",
                        className: "w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
                        children: [
                          {
                            tag: "span",
                            text: "f",
                            className: "text-lg font-bold"
                          }
                        ]
                      },
                      {
                        tag: "a",
                        className: "w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
                        children: [
                          {
                            tag: "span",
                            text: "IG",
                            className: "text-xs font-bold"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                tag: "div",
                children: [
                  {
                    tag: "h4",
                    text: "Product",
                    className: "font-bold mb-4 text-lg",
                    meta: { editable: true }
                  },
                  {
                    tag: "ul",
                    className: "space-y-3",
                    children: [
                      { tag: "li", children: [{ tag: "a", text: "Features", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Pricing", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Templates", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Integrations", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Changelog", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] }
                    ]
                  }
                ]
              },
              {
                tag: "div",
                children: [
                  {
                    tag: "h4",
                    text: "Company",
                    className: "font-bold mb-4 text-lg",
                    meta: { editable: true }
                  },
                  {
                    tag: "ul",
                    className: "space-y-3",
                    children: [
                      { tag: "li", children: [{ tag: "a", text: "About Us", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Blog", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Careers", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Contact", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Partners", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] }
                    ]
                  }
                ]
              },
              {
                tag: "div",
                children: [
                  {
                    tag: "h4",
                    text: "Resources",
                    className: "font-bold mb-4 text-lg",
                    meta: { editable: true }
                  },
                  {
                    tag: "ul",
                    className: "space-y-3",
                    children: [
                      { tag: "li", children: [{ tag: "a", text: "Documentation", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Help Center", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Community", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Privacy Policy", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] },
                      { tag: "li", children: [{ tag: "a", text: "Terms of Service", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }] }
                    ]
                  }
                ]
              }
            ]
          },
          {
            tag: "div",
            className: "pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4",
            children: [
              {
                tag: "p",
                text: "© 2024 YourBrand. All rights reserved.",
                className: "text-gray-400",
                meta: { editable: true }
              },
              {
                tag: "div",
                className: "flex gap-6 text-sm",
                children: [
                  { tag: "a", text: "Privacy", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } },
                  { tag: "a", text: "Terms", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } },
                  { tag: "a", text: "Cookies", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } },
                  { tag: "a", text: "Sitemap", className: "text-gray-400 hover:text-white transition-colors cursor-pointer", meta: { editable: true } }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  newsletter: {
    tag: "section",
    className: "w-full py-24 px-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600",
    children: [
      {
        tag: "div",
        className: "max-w-4xl mx-auto text-center",
        children: [
          {
            tag: "h2",
            text: "Stay in the Loop",
            className: "text-4xl md:text-5xl font-bold text-white mb-4",
            meta: { editable: true }
          },
          {
            tag: "p",
            text: "Get the latest updates, tips, and exclusive content delivered straight to your inbox.",
            className: "text-xl text-white/90 mb-8",
            meta: { editable: true }
          },
          {
            tag: "div",
            className: "flex flex-col sm:flex-row gap-4 max-w-xl mx-auto",
            children: [
              {
                tag: "input",
                className: "flex-1 px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white",
                meta: { editable: true }
              },
              {
                tag: "button",
                text: "Subscribe",
                className: "px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "p",
            text: "Join 10,000+ subscribers. Unsubscribe anytime.",
            className: "text-white/70 mt-4 text-sm",
            meta: { editable: true }
          }
        ]
      }
    ]
  },

  faq: {
    tag: "section",
    className: "w-full py-24 px-6 bg-gray-50",
    children: [
      {
        tag: "div",
        className: "max-w-4xl mx-auto",
        children: [
          {
            tag: "div",
            className: "text-center mb-16",
            children: [
              {
                tag: "h2",
                text: "Frequently Asked Questions",
                className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                meta: { editable: true }
              },
              {
                tag: "p",
                text: "Everything you need to know about our platform.",
                className: "text-xl text-gray-600",
                meta: { editable: true }
              }
            ]
          },
          {
            tag: "div",
            className: "space-y-4",
            children: [
              {
                tag: "div",
                className: "bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow",
                children: [
                  {
                    tag: "h3",
                    text: "How does the free trial work?",
                    className: "text-xl font-bold text-gray-900 mb-2",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "You get full access to all features for 14 days. No credit card required. You can cancel anytime during the trial period.",
                    className: "text-gray-600",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow",
                children: [
                  {
                    tag: "h3",
                    text: "Can I change my plan later?",
                    className: "text-xl font-bold text-gray-900 mb-2",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
                    className: "text-gray-600",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow",
                children: [
                  {
                    tag: "h3",
                    text: "What payment methods do you accept?",
                    className: "text-xl font-bold text-gray-900 mb-2",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal.",
                    className: "text-gray-600",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow",
                children: [
                  {
                    tag: "h3",
                    text: "Is my data secure?",
                    className: "text-xl font-bold text-gray-900 mb-2",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Absolutely. We use bank-level encryption and comply with all major security standards including SOC 2 and GDPR.",
                    className: "text-gray-600",
                    meta: { editable: true }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  stats: {
    tag: "section",
    className: "w-full py-24 px-6 bg-gray-900 text-white",
    children: [
      {
        tag: "div",
        className: "max-w-7xl mx-auto",
        children: [
          {
            tag: "div",
            className: "grid md:grid-cols-4 gap-12",
            children: [
              {
                tag: "div",
                className: "text-center",
                children: [
                  {
                    tag: "p",
                    text: "10,000+",
                    className: "text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Active Users",
                    className: "text-gray-400 text-lg",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "text-center",
                children: [
                  {
                    tag: "p",
                    text: "50,000+",
                    className: "text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Pages Created",
                    className: "text-gray-400 text-lg",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "text-center",
                children: [
                  {
                    tag: "p",
                    text: "99.9%",
                    className: "text-5xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Uptime",
                    className: "text-gray-400 text-lg",
                    meta: { editable: true }
                  }
                ]
              },
              {
                tag: "div",
                className: "text-center",
                children: [
                  {
                    tag: "p",
                    text: "4.9/5",
                    className: "text-5xl font-bold mb-2 bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent",
                    meta: { editable: true }
                  },
                  {
                    tag: "p",
                    text: "Customer Rating",
                    className: "text-gray-400 text-lg",
                    meta: { editable: true }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
};