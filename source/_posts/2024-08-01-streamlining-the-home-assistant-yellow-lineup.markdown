---
layout: post
title: "精简 Home Assistant Yellow 产品线"
description: "Home Assistant Yellow 仍将是我们的旗舰产品，该产品线将迎来小幅调整。"
date: 2024-08-01 00:00:01
date_formatted: "August 1, 2024"
author: Andy Gill
comments: true
categories: Announcements
og_image: /images/blog/2024-08-yellow-lineup/art.jpg
---
<p class='img'><img src='/home-assistant/images/blog/2024-08-yellow-lineup/art.jpg' style='border: 0;box-shadow: none;' alt="Home Assistant Yellow and packaging">完全组装好的 Home Assistant Yellow，附带额外（不含）的 NVMe 存储和 Z-Wave GPIO 模块</p>

**TL;DR：** 我们现在只以套件形式销售 Home Assistant Yellow，需要单独购买 CM4。Home Assistant Green 是最适合初学者的即插即用选择。

让更多人使用 Home Assistant 的一个重要环节是提供出色的专用硬件。我们的目标是提供让入门 Home Assistant 比以往更轻松的硬件，同时为高级用户提供有吸引力的选择。2022 年，我们开始发售 [Home Assistant Yellow](/home-assistant/yellow/)，我很高兴地说，到了 2024 年，它仍然是我们旗舰级的硬件产品。我们相信这款可扩展的小型强劲设备还有很长的生命周期，这也是我们正在精简硬件产品线、使其未来定位更清晰的原因。

我们现在只以套件形式销售 Home Assistant Yellow，并已停止生产 Home Assistant Yellow Standard（我们预装了 CM4 和 Home Assistant 的预组装版本）。请放心，由于 Home Assistant Yellow Standard 的硬件与我们的套件完全相同，它将继续获得同样的支持和软件更新。套件将继续提供带或不带以太网供电（PoE）的版本。

这不是什么重大变化，但我们希望让社区知晓——如果你想了解我们为什么做出这一改变，以及我们[现有硬件的对比情况](#comparison)，请继续阅读。

<!--more-->

## 背景

在推出 Home Assistant Yellow 时，我们的设计就考虑了可扩展性。它内置 Zigbee/Thread 无线电模块、用于更强大存储的 M.2 插槽，以及用于增加更多连接性的 USB 接口（例如添加我们未来的 [Z-Wave 设备](/home-assistant/blog/2024/06/12/roadmap-2024h1/#next-priority-home-assistant-connect-hardware-for-z-wave)）。最重要的是，你可以通过更换 Raspberry Pi Compute Module 4（CM4）来改变设备的核心规格。这使用户能够增加 RAM、添加 eMMC 存储，甚至添加内置的 Wi-Fi/蓝牙。

所有这些可扩展性都很棒，但我们发现许多用户希望有更简单直接的方式来开始使用 Home Assistant。这就是我们创建 Home Assistant Yellow Standard 版本的原因，它包含一块已将 Home Assistant 预装到板上的 CM4——与我们的套件不同，无需任何组装。这意味着你只需插上网线和电源，就可以立即开始使用。

### Green 遇上 Yellow

时间来到 2023 年，为了打造一个更实惠的入门选择，我们推出了 [Home Assistant Green](/home-assistant/green/)。它不仅价格更低，还更好地承担了 Home Assistant Yellow Standard 曾经扮演的即插即用角色。从时间上看，2021 年和 2022 年并不是采购 Raspberry Pi 产品（包括 CM4）的轻松时期。我们从这类产品额外的供应链复杂性中学到了一些重要教训，这也影响了我们设计 Green 时的思路。最终，Home Assistant Green 作为更好的初学者选择，促使我们停止了 Standard 的生产。虽然 Home Assistant Yellow Standard 目前在各大零售商处已缺货，但它将继续获得支持。

## 对比

<p class='img'><img src='/home-assistant/images/blog/2024-08-yellow-lineup/green-meets-yellow.jpg' style='border: 0;box-shadow: none;' alt="Home Assistant Green and Yellow compared">Home Assistant Green 与 Yellow 对比——可以看出它们大小相仿</p>
如果你已经决定购买官方 Home Assistant 硬件，但不知道从何入手，这里有一个简单的对比，帮助你在 Green 和 Yellow 之间做出选择。

<br><br>
<table style="font-size: 0.9em; width: 100%;">
  <colgroup>
    <col style="width: 20%;">
    <col style="width: 40%;">
    <col style="width: 40%;">
  </colgroup>
  <thead>
    <tr>
      <th style="font-size: 1.2em;">功能</th>
      <th style="font-size: 1.2em;">Home Assistant Green</th>
      <th style="font-size: 1.2em;">Home Assistant Yellow 套件</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>最适合</b></td>
      <td>初学者，即插即用</td>
      <td>高级用户，动手爱好者，可扩展性</td>
    </tr>
    <tr>
      <td><b>设置</b></td>
      <td>简单——插上随附的两根线缆即可开始使用</td>
      <td>需要购买 CM4、进行基本的 <a href="https://yellow.home-assistant.io/power-supply/">组装</a>和 <a href="https://yellow.home-assistant.io/power-supply/#installing-home-assistant-software-on-kit">软件安装</a></td>
    </tr>
    <tr>
      <td><b>连接性</b></td>
      <td>通过随附线缆进行以太网连接</td>
      <td>通过随附线缆进行以太网连接</td>
    </tr>
    <tr>
      <td><b>内置 Zigbee/Thread</b></td>
      <td>无 <p>（可通过 <a href="/home-assistant/connectzbt1/">Home Assistant Connect ZBT-1</a> 添加）</p></td>
      <td>有 <p>（板载 <a href="https://yellow.home-assistant.io/guides/about-firmware-options/">Zigbee 3.0 / Thread</a>）</p></td>
    </tr>
    <tr>
      <td><b>可扩展性</b></td>
      <td>
        良好
        <ul>
          <li>2 个 USB 接口</li>
        </ul>
      </td>
      <td>
        最佳
        <ul>
          <li>1 个计算模块连接器（RAM、eMMC、Wi-Fi/蓝牙）</li>
          <li>1 个 NVMe 插槽</li>
          <li>2 个 USB 接口</li>
          <li>10 针 GPIO</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><b>供电</b></td>
      <td>随附电源适配器</td>
      <td>
        <a href="https://yellow.home-assistant.io/">取决于型号</a>：
        <ul>
          <li>套件：随附电源适配器</li>
          <li>套件 PoE：以太网供电，不含电源适配器</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><b>它们的共同点</b></td>
      <td colspan="2">两者都体积小巧、无风扇/静音、功耗极低且性能扎实，带来流畅的 Home Assistant 体验。此外，购买其中任何一款都是对 Home Assistant 开发的支持！</td>
    </tr>
    <tr>
      <td><b>更多信息</b></td>
      <td><a href="/home-assistant/green/">了解更多关于 Home Assistant Green 的信息</a></td>
      <td><a href="/home-assistant/yellow/">了解更多关于 Home Assistant Yellow 的信息</a></td>
    </tr>
  </tbody>
</table>

## 结语

这一小小的变化帮助我们在为新老用户继续提供出色硬件选择的同时保持简洁。但正如我们常说的，在你手头的任何硬件上运行 Home Assistant 都可以，无论是我们的硬件还是你已有的设备。归根结底，我们的主要目标之一是构建一个更可持续的智能家居。
