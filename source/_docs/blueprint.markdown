---
title: "关于蓝图"
description: "蓝图是现成的自动化、脚本和模板实体，只需点击几下即可安装，并可根据您的家庭进行自定义，无需编写代码。"
related:
  - docs: /docs/blueprint/schema/
    title: 关于蓝图模式
  - docs: /docs/blueprint/selectors/
    title: 关于蓝图选择器
  - docs: /docs/automation/using_blueprints/
    title: 在自动化中使用蓝图
  - docs: /docs/blueprint/tutorial/
    title: "教程：创建自动化蓝图"
  - title: "蓝图社区论坛"
    url: /get-blueprints
---

蓝图是向 Home Assistant 添加自动化、脚本或模板实体（template entity）的最简单方式。社区中的某个人已经完成了编写配置的工作，而您只需填写与您家庭相关的部分，例如要监视哪个传感器、要控制哪盏灯。

您可以在[社区蓝图论坛][blueprint-forums]中找到适用于几乎所有常见用例的蓝图：运动感应灯、低电量通知、节日灯饰、基于在家的供暖控制等等。

本页面是一个概要介绍。如果您想创建自己的蓝图并分享，请参阅[关于蓝图模式](/home-assistant/docs/blueprint/schema/)。

## 什么是蓝图？

蓝图是一种 {% term script %}、{% term automation %} 或[模板实体](/home-assistant/integrations/template/)配置，其中某些部分被留空，等待您来填写。这样，同一个蓝图就可以使用不同的设备和设置反复重用。

假设您想在检测到运动时打开一盏灯。蓝图提供了通用的自动化，同时让您选择_哪个_运动传感器和_哪盏_灯。您可以两次使用同一个蓝图，一次用于走廊，一次用于浴室，最终得到两个完全独立的自动化，它们各自按照您配置的方式运行。

自动化会继承构建它们所用的蓝图，因此如果蓝图被更新，所有使用该蓝图的自动化都会在 Home Assistant 下次重新加载时应用更改。要手动重新加载，请前往 {% my tools_yaml title="**Settings** > **Tools** > **YAML**" %} 并重新加载自动化。

蓝图由社区在[蓝图社区论坛][blueprint-forums]中分享。

[blueprint-forums]: /get-blueprints
