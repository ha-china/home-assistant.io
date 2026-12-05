---
description: 关于如何在 Home Assistant 中集成 Freedompro 配件的说明。
ha_release: 2021.7
ha_domain: freedompro
---

[Freedompro](https://freedompro.eu/) 是一家专注于家居自动化的公司，其设计和制造的产品旨在让家庭自动化（domotics）对每个人都触手可及，无论是安装人员还是爱好者。[Freedompro 产品](https://freedompro.eu/collections/easykon) 的设计易于使用，安装快捷方便。

Freedompro 的产品安装在电气系统上后，可让您控制家中已有的所有 KNX 和 MyHome SCS 设备。

本集成可让您控制所有 [Freedompro](https://freedompro.eu/) 配件。

## 前期准备

您需要从 Freedompro 的应用中获取 API 密钥才能使用本集成。

1. 在手机上下载应用：([Android](https://play.google.com/store/apps/details?id=eu.freedompro.app) / [iOS](https://apps.apple.com/app/id1598082027))。
2. 注册并创建您的第一个家。
3. 在开始集成之前，请确保至少有一个配件已与 Freedompro Cloud 配对。
4. 切换到 **Profile**（个人资料）标签页（右下角）。
5. 向下滚动到 **Tools**（工具），点击 **Api Key**。
6. 生成一个 API 密钥。

{% include integrations/config_flow.md %}
