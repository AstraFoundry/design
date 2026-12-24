"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@astrafoundry/design/ui";

const products = [
  ["Lyra", "按你的语气一起写作。"],
  ["Arion", "在自己的设备上运行智能体。"],
  ["Telo", "把团队知识集中在一处。"],
];

export default function NavigationMenuBasicZh() {
  return (
    <NavigationMenu aria-label="主导航">
      <NavigationMenuItem>
        <NavigationMenuTrigger>产品</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid w-[26rem] grid-cols-1 gap-0.5">
            {products.map(([name, text]) => (
              <li key={name}>
                <NavigationMenuLink href={`#${name}`}>
                  <span className="block font-medium">{name}</span>
                  <span className="block text-muted-foreground">{text}</span>
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>公司</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="w-56">
            {["关于", "设计", "招聘"].map((item) => (
              <li key={item}>
                <NavigationMenuLink href={`#${item}`}>{item}</NavigationMenuLink>
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
