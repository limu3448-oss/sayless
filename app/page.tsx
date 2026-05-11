"use client";

import { FormEvent, useEffect, useState } from "react";

const navItems = [
  { href: "#drop", label: "Drop" },
  { href: "#lookbook", label: "Lookbook" },
  { href: "#manifesto", label: "Manifesto" },
  { href: "#subscribe", label: "Subscribe" }
];

const drops = [
  {
    id: "SL-01",
    src: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=82",
    alt: "做旧卫衣与复古街头单品",
    title: "washed trail hoodie",
    description: "褪色卫衣，宽肩落袖，像从旧唱片店一路穿到山口。",
    tags: ["washed cotton", "boxy fit"]
  },
  {
    id: "SL-02",
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=82",
    alt: "宽松工装裤与街头穿搭",
    title: "loose cargo denim",
    description: "牛仔蓝里加一点泥土感，口袋够多，步子也可以更大。",
    tags: ["cargo pocket", "faded denim"]
  },
  {
    id: "SL-03",
    src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82",
    alt: "格纹外套与复古混搭",
    title: "check field shirt",
    description: "旧格纹、硬挺下摆、轻微毛边，适合叠穿在白 T 外面。",
    tags: ["vintage check", "layer ready"]
  },
  {
    id: "SL-04",
    src: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=82",
    alt: "机能背心与户外街头风格",
    title: "utility vest shell",
    description: "山系机能背心，轻、能装、不抢戏，给日常留一点野路子。",
    tags: ["utility", "city hiking"]
  }
];

const looks = [
  {
    src: "/assets/look-field-street.svg",
    alt: "草地边穿着宽松机能单品的松弛街头造型",
    fallback: "soft field streetwear",
    label: "grass side streetwear"
  },
  {
    src: "/assets/look-dirt-road.svg",
    alt: "年轻人在泥土地面和山系色彩里的松弛潮流穿搭",
    fallback: "relaxed outdoor pose",
    label: "relaxed dirt-ground fit"
  },
  {
    src: "/assets/look-field-outerwear.svg",
    alt: "城市边缘草地路径上的山系街头外套造型",
    fallback: "field outerwear mood",
    label: "field outerwear mood"
  },
  {
    src: "https://images.pexels.com/photos/29463957/pexels-photo-29463957.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "户外蓝天下张开双臂的宽松潮流穿搭",
    fallback: "youth outdoor street",
    label: "open-sky youth uniform"
  },
  {
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1300&q=82",
    alt: "潮牌服装陈列与复古色彩",
    fallback: "fabric memory notes",
    label: "drop notes / fabric memory"
  }
];

const notes = [
  ["Silhouette", "宽松但不拖沓，适合叠穿和日常移动。"],
  ["Texture", "水洗、毛边、旧棉、格纹和轻微做旧。"],
  ["Utility", "机能口袋、耐穿面料、城市通勤到短途出走。"]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.namedItem("email") as HTMLInputElement | null;

    if (!email?.checkValidity()) {
      setFormStatus("先填一个能收到风声的邮箱。");
      email?.focus();
      return;
    }

    setFormStatus("已收到。下一次 Drop 前，我们会轻轻敲门。");
    form.reset();
  }

  return (
    <>
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="sayless home" onClick={closeMenu}>
          sayless
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span />
        </button>
        <nav className="nav-links" aria-label="主导航">
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="sayless brand introduction">
          <div className="hero-content">
            <div className="kicker">new vintage fieldwear</div>
            <h1>sayless</h1>
            <div className="hero-copy">
              <p>少说一点，去追风、追路、追热爱。生在城市的边缘，也一直向旷野那边走。</p>
              <div className="hero-actions">
                <a className="btn btn-paper" href="#drop">
                  看本季 Drop
                </a>
                <a className="btn btn-ghost" href="#manifesto">
                  读品牌宣言
                </a>
              </div>
            </div>
            <div className="scroll-note">city born, field chasing, made for everyday escape</div>
          </div>
        </section>

        <section className="section" id="drop">
          <div className="section-head">
            <div>
              <p className="eyebrow">Drop Preview / 01</p>
              <h2>旧衣柜里的新风</h2>
            </div>
            <p>宽松廓形、做旧纹理、山系口袋和轻朋克小细节混在一起。不是为了看起来很用力，只是出门时刚好能装下今天的自由。</p>
          </div>

          <div className="drop-grid">
            {drops.map((drop) => (
              <article className="drop-card" data-id={drop.id} key={drop.id}>
                <div className="drop-media">
                  <img src={drop.src} alt={drop.alt} />
                </div>
                <div className="drop-info">
                  <h3>{drop.title}</h3>
                  <p>{drop.description}</p>
                  <div className="tag-row">
                    {drop.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section lookbook" id="lookbook">
          <div className="section-head">
            <div>
              <p className="eyebrow">Lookbook / 02</p>
              <h2>城市和旷野之间</h2>
            </div>
            <p>像一组没有摆拍感的路上照片：旧街区、草坡、山路、便利店门口。衣服不替你说话，只陪你跑远一点。</p>
          </div>

          <div className="look-grid">
            {looks.map((look) => {
              const hasFailed = failedImages[look.src];
              return (
                <figure className={`look${hasFailed ? " image-error" : ""}`} data-fallback={look.fallback} key={look.src}>
                  {!hasFailed && (
                    <img
                      src={look.src}
                      alt={look.alt}
                      onError={() => setFailedImages((images) => ({ ...images, [look.src]: true }))}
                    />
                  )}
                  <span>{look.label}</span>
                </figure>
              );
            })}
          </div>
        </section>

        <section className="section manifesto" id="manifesto">
          <div className="manifesto-poster">
            <p className="poster-title">
              born in the city
              <br />
              chasing the field
            </p>
          </div>
          <div className="manifesto-copy">
            <div>
              <p className="eyebrow">Manifesto / 03</p>
              <h2>不用解释太多</h2>
            </div>
            <blockquote>少说，出发。</blockquote>
            <p>sayless 做的是能被反复穿出门的衣服。它有街头的松弛，也有户外的实用；有美式复古的旧感，也有亚洲日常里的清爽比例。</p>
            <p>我们喜欢那些不完美的痕迹：洗旧的颜色、被风吹皱的衣角、塞得下耳机和车票的口袋。城市给你速度，旷野给你方向。</p>
            <div className="notes-strip">
              {notes.map(([title, copy]) => (
                <div className="note" key={title}>
                  <strong>{title}</strong>
                  <span>{copy}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section subscribe" id="subscribe">
          <div className="subscribe-panel">
            <div>
              <p className="eyebrow">Subscribe / 04</p>
              <h2>下一次风起前通知你</h2>
              <p>留下邮箱，接收 sayless 新品 Drop、Lookbook 和不定期的 field notes。没有噪音，只有值得出门的消息。</p>
            </div>
            <form className="signup" onSubmit={handleSubmit}>
              <div className="signup-row">
                <input type="email" name="email" placeholder="yourmail@example.com" aria-label="邮箱地址" required />
                <button type="submit">Notify me</button>
              </div>
              <div className="form-status" role="status" aria-live="polite">
                {formStatus}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>sayless studio / 2026</span>
        <span>主理人：barry</span>
        <span>new vintage fieldwear for everyday escape</span>
      </footer>
    </>
  );
}
