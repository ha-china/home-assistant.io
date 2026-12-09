---
title: "Dashboards"
description: "了解 Home Assistant 仪表盘的构成，从侧边栏和工具栏到视图、徽章、分区和卡片，并通过拖放构建您自己的仪表盘。"
related:
  - docs: /integrations/entity/
    title: 仪表盘主题
  - docs: /dashboards/dashboards/#creating-a-new-dashboard
    title: 创建新仪表盘
  - docs: /dashboards/cards/
    title: 关于卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
  - url: https://demo.home-assistant.io
    title: 交互式仪表盘演示
  - url: https://home-assistant-cards.bessarabov.com/
    title: Home Assistant 卡片
  - url: https://github.com/custom-cards
    title: Community custom cards
interface_callouts:
  - number: 1
    label: Sidebar header
    x: 2
    y: 2
    width: 251
    height: 51
    marker_x: 240
    marker_y: 16
  - number: 2
    label: Dashboards
    x: 2
    y: 60
    width: 251
    height: 179
    marker_x: 240
    marker_y: 150
  - number: 3
    label: Settings, Notifications, and user profile
    x: 2
    y: 556
    width: 251
    height: 135
    marker_x: 240
    marker_y: 570
  - number: 4
    label: Toolbar
    x: 258
    y: 2
    width: 702
    height: 51
    marker_x: 399
    marker_y: 27
  - number: 5
    label: Toolbar buttons
    x: 968
    y: 6
    width: 141
    height: 43
    marker_x: 957
    marker_y: 27
  - number: 6
    label: Badges
    x: 552
    y: 73
    width: 274
    height: 49
    marker_x: 540
    marker_y: 97
  - number: 7
    label: Section
    x: 698
    y: 133
    width: 397
    height: 231
    marker_x: 1094
    marker_y: 133
  - number: 8
    label: Card
    x: 283
    y: 431
    width: 198
    height: 66
    marker_x: 480
    marker_y: 431
---

仪表盘是您和家人打开 Home Assistant 应用或网站时看到的界面。它是您家的概览视图：哪些灯开着、每个房间的温度是多少、谁在家，以及现在正在发生什么。在同一个仪表盘上，只需轻点一下，即可调暗灯光、启动机器人吸尘器或布防警报系统。

Home Assistant 开箱即带一个仪表盘，它会根据您添加的设备自动生成。在此基础上，您可以通过拖放以可视化的方式构建自己的仪表盘，无需编写代码。您可以为厨房平板电脑制作一个专注的仪表盘，为访客制作一个简单的仪表盘，再为自己制作一个详细的仪表盘。

## Sidebar, toolbar, and dashboard elements

When you open Home Assistant, you see a dashboard with the sidebar on the left and the toolbar at the top.

{% include docs/image_callouts.html
id="interface-callout"
image="/images/dashboards/interface-parts.png"
width=1120
height=700
alt="A Home Assistant dashboard in the Home Assistant demo, with the sidebar open and numbered callouts on its parts."
callouts=page.interface_callouts
caption="The parts of the interface, shown in the Home Assistant demo. Select a number to jump to its description."
%}

The numbers in the screenshot mark the following parts:

1. <span class="callout-target" id="interface-callout-1">Sidebar header</span>: The top of the sidebar shows the title **Home Assistant** and the **Sidebar toggle** {% icon "mdi:menu-open" %} button, which collapses or expands the sidebar. On a narrow screen, such as a phone, the sidebar is hidden. To open it, select **Sidebar toggle** {% icon "mdi:menu" %} in the top left.
2. <span class="callout-target" id="interface-callout-2">Dashboards</span>: The sidebar lists the dashboards and other pages that you can open.
3. <span class="callout-target" id="interface-callout-3">**Settings**, **Notifications**, and your user profile</span>: These items stay at the bottom of the sidebar. **Settings** is only shown to administrators. It isn't a dashboard. It's where you add devices, create automations, manage people, and maintain your system.
4. <span class="callout-target" id="interface-callout-4">Toolbar</span>: The bar at the top of the current page shows the title of the page. If a dashboard has more than one view, the toolbar shows a tab for each view.
5. <span class="callout-target" id="interface-callout-5">Toolbar buttons</span>: These buttons act on the current page. On a dashboard, they are **Add to Home Assistant** {% icon "mdi:plus" %}, **Search Home Assistant** {% icon "mdi:magnify" %}, and **Edit dashboard** {% icon "mdi:pencil" %}. On a narrow screen, these buttons move into the menu {% icon "mdi:dots-vertical" %} in the top right.
6. <span class="callout-target" id="interface-callout-6">Badges</span>: Badges are small elements at the top of a view. They show the state of an entity at a glance. For more information, refer to [Badges](/home-assistant/dashboards/badges/).
7. <span class="callout-target" id="interface-callout-7">Section</span>: A section is a group of cards with a heading. For example, a section can hold all the cards for the living room. For more information, refer to [Sections view](/home-assistant/dashboards/sections/).
8. <span class="callout-target" id="interface-callout-8">Card</span>: A card is one element of a dashboard. It shows information about a {% term device %} or an {% term entity %}, and often lets you control it. For more information, refer to [Cards](/home-assistant/dashboards/cards/).

Everything below the toolbar and to the right of the sidebar is the page itself.
On a dashboard, this is a [view](/home-assistant/dashboards/views/), which holds the badges, sections, and cards.

## What different users see

What you see depends on your user account:

- **Settings** is only shown to [administrators](/home-assistant/docs/configuration/user-configuration/#about-user-accounts). The same is true for the **Add to Home Assistant** {% icon "mdi:plus" %} and **Edit dashboard** {% icon "mdi:pencil" %} buttons.
- A dashboard that is set to **Admin-only** is hidden from all other users. To set this, refer to [Creating a new dashboard](/home-assistant/dashboards/dashboards/#creating-a-new-dashboard).
- The order of the items in the sidebar, and which of them are hidden, is your personal choice. It is saved with your user account. To change it, refer to [Reorganizing items in the sidebar](/home-assistant/dashboards/dashboards/#reorganizing-items-in-the-sidebar).

## Ways to customize a dashboard

You can customize your dashboard using various options:

- 使用不同的卡片类型来可视化数据并控制您的智能家居设备。
- [主题](/home-assistant/integrations/frontend/#defining-themes)（甚至可以针对单个卡片进行设置）。
- 覆盖实体的[名称](/home-assistant/dashboards/naming/)和图标。
- 使用来自我们出色社区的自定义卡片。

## Explore the interactive demo dashboard

请通过[交互式演示](https://demo.home-assistant.io)亲自试用。

## 开始创建您自己的仪表盘

要创建您自己的仪表盘，请按照[创建新仪表盘](/home-assistant/dashboards/dashboards/#creating-a-new-dashboard)中的步骤操作。

<p class='img'>
  <img src="/home-assistant/images/dashboards/section_view_rearrange_cards.gif" alt="Editing a dashboard in section view and rearranging cards"/>
  Editing a dashboard in section view and rearranging cards.
</p>

## Discuss dashboard

- 欢迎在[前端仓库](https://github.com/home-assistant/frontend/)中提出建议
- 如需仪表盘方面的帮助，请加入[我们的聊天](/home-assistant/join-chat/)中的 `#frontend` 频道或访问[我们的论坛](https://community.home-assistant.io/c/34)
