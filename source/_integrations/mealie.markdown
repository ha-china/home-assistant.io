---
description: 关于如何在 Home Assistant 中设置 Mealie 设备的说明。
ha_release: 2024.7
ha_domain: mealie
---

[Mealie](https://mealie.io/) 是一个开源、自托管的食谱管理器、膳食计划器和购物清单。Mealie {% term integration %} 将获取并允许您创建和更新 Mealie 实例中保存的数据。

## 使用场景

- 在日历中查看您即将到来的膳食计划。
- 使用自动化或语音助手将物品添加到购物清单。
- 使用[地理围栏存在检测](/home-assistant/getting-started/presence-detection/)，当您接近商店时提醒您购物清单中还有物品需要取货。
- 按食材搜索食谱。

## 支持的版本

支持 Mealie 3.2.0 及更高版本的实例。

## 前提条件

您需要在 Mealie 安装中创建 API 令牌：

1. 登录 Mealie。
2. 进入您的用户（个人资料）页面。
3. 在（`/user/profile/api-tokens`）下进入 **Manage Your API Tokens**。
4. 输入一个有意义的令牌名称，例如 'Home Assistant'。
5. 选择 **Generate**。
6. 复制现在显示的令牌，以便稍后粘贴到 Home Assistant 中。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: 您的 Mealie 安装的 URL。
API token:
  description: 您在前提条件中为 Mealie 安装生成的 API 令牌。
Verify SSL certificate:
  description: 除非您的 Mealie 安装使用自签名证书，否则请启用此选项。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Recognize food in new items:
  description: >-
    启用后，Mealie 会检查新的待办清单项，以在您的食材中查找匹配项并识别数量和单位。如果找到确定的匹配项，Mealie 会将食材、单位和数量分别添加。否则，该项目将作为备注添加。默认启用。
Recognize food in edited items:
  description: >-
    启用后，Mealie 会检查已编辑的待办清单项，以在您的食材中查找匹配项并识别数量和单位。如果找到确定的匹配项，Mealie 会更新食材、单位和数量。如果禁用，该项目将按输入内容更新。默认启用。
Recognition method:
  description: 用于处理待办清单项的方法。可用方法为 **Brute force**、**Natural language processing** 和 **OpenAI**。默认为 **Natural language processing**。如果您选择 **OpenAI**，则必须在 Mealie 中设置 API 密钥。
{% endconfiguration_basic %}

## 可用日历

该集成将为每种膳食计划类型创建一个 {% term calendar %}，每小时更新一次：

- 早餐
- 午餐
- 晚餐
- 配菜
- 甜点
- 饮品
- 小吃

## 购物清单

该集成将为每个 Mealie 购物清单创建一个待办清单，每 5 分钟更新一次。

在选项中启用后，添加到待办清单或在待办清单中编辑的项目将由 Mealie 解析。如果找到与现有食材的确定匹配项，该项目将作为带有单独数量和单位的 Mealie 食材添加或更新。

## 传感器

该集成为统计数据提供以下传感器，每 15 分钟更新一次：

- 食谱数量
- 分类（例如饮料、甜点、意大利菜、海鲜）
- 标签（例如酒精）
- 工具（例如电压力锅、空气炸锅或烧烤架）
- 用户

{% include integrations/actions.md %}

## 已知限制

- 当您编辑购物清单中的食材时，如果解析未找到确定的匹配项，或者 **Parse edited to-do list items** 已禁用，它将被转换为备注。

## 故障排除

如果您使用的是适用于 Home Assistant 的 Mealie 应用（以前称为 Mealie 附加组件），请使用带有端口号（默认 9090）的直接 URL 访问 Mealie 网页。不要使用以 /xxx_mealie 结尾的 ingress URL。

在报告问题之前，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)并重启集成。一旦问题再次出现，请再次停止调试日志记录（_调试日志文件将自动开始下载_）。此外，_如果仍然可能_，请下载 {% term diagnostics %} 数据。如果您已收集调试日志和诊断数据，请将它们包含在问题报告中。

## 移除集成

此集成遵循标准的集成移除流程。移除集成后，您可以通过进入 Mealie 网页界面中的您的账户，然后进入 **Manage Your API Tokens**，删除您为 Home Assistant 创建的令牌（假设它仅被此集成使用）。

{% include integrations/remove_device_service.md %}
