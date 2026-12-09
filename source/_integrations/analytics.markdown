---
description: 共享系统分析和诊断数据
ha_release: 2021.4
ha_domain: analytics
---

{% assign current_version = site.current_major_version | append: "." | append: site.current_minor_version | append: "." | append: site.current_patch_version  %}

**Analytics** {% term integration %} 允许你自愿将 Home Assistant 安装的使用信息与 Home Assistant 项目共享。汇总结果发布在 [analytics.home-assistant.io](https://analytics.home-assistant.io)。这些数据有助于项目决定将开发精力集中在哪些方面，并且在倡导产品中的本地控制和注重隐私的功能时，为制造商提供具体的数字。

{% important %}
共享分析数据完全是可选的。除非你明确选择加入，否则不会从你的安装发送任何内容，并且你可以随时更改共享的内容或将其关闭。只有汇总的匿名总计数据会公开发布。你个人的安装永远不会从公开数据中被识别出来。
{% endimportant %}

## 为什么要共享？

- 塑造路线图：集成使用数量有助于 Home Assistant 团队确定优先改进、重写或扩展哪些集成。
- 为开放家居发声：当团队与制造商沟通时，像“有 X 千名 Home Assistant 用户拥有设备 Y”这样的具体数字比轶事更有说服力。这直接促成了制造商添加本地 API、本地控制和尊重隐私的功能。
- 帮助其他用户发现集成：[analytics.home-assistant.io](https://analytics.home-assistant.io) 上的公开仪表盘让任何人都能看到哪些集成和设备受欢迎，这可以帮助新用户决定尝试什么。

## 启用分析

你可以在初始设置期间选择加入，也可以在之后随时通过前往 {% my analytics title="**设置** > **系统** > **分析**" %} 来选择加入。

{% my analytics badge %}

启用后，数据会在 Home Assistant 启动 15 分钟后发送，之后在运行期间每 24 小时发送一次。发送的确切数据也会打印到你的日志中，因此你可以随时查看共享了什么。

## 可以共享的内容

分析分为几个独立的选项，以便你可以准确选择你愿意共享的内容。下面描述了每个选项。

### 基本分析

基本分析包括：

- 你安装的唯一标识符，以便每个安装只被计数一次。
- 你正在运行的 Home Assistant 版本。
- Home Assistant 安装类型。
- 你的国家代码，在服务器端从你的 IP 地址推导得出。例如，挪威为 `"NO"`。
  - 如果你位于美国，这还会包括地区（州）代码，例如，科罗拉多为 `"CO"`。

如果你的系统包含 Supervisor，这还会包含：

- 你的安装是否受支持
- 你的安装是否健康
- 你的安装架构

如果你运行的是 Home Assistant Operating System，这还会包含：

- 你正在使用的板卡类型
- 操作系统的版本

{% details "示例负载" %}

```json
{
  "uuid": "12a3456bc78d90123ef4567g789012h3",
  "version": "{{current_version}}",
  "installation_type": "Home Assistant OS",
  "supervisor": {
    "healthy": true,
    "supported": true,
    "arch": "amd64"
  },
  "operating_system": {
    "board": "odroid-n2",
    "version": "{{site.data.version_data.hassos['odroid-n2']}}"
  }
}
```

{% enddetails %}

### 使用情况分析

_需要启用基本分析。_

使用情况分析包括：

- 你所有核心集成的名称。
- 你所有自定义集成的名称和版本（如果你有的话）。
- [recorder 集成](/home-assistant/integrations/recorder)使用的数据库引擎的名称和版本。
- 是否配置了[能源集成](/home-assistant/integrations/energy)。
- 是否配置了 [HTTP 证书](/home-assistant/integrations/http/#ssl_certificate)。

如果你的系统包含 Supervisor，这还会包含：

- Home Assistant 中的每个应用（以前称为加载项）
  - 名称
  - 版本
  - 是否启用了保护模式
  - 是否启用了自动更新

关于保护模式和自动更新的作用，请参阅[应用选项](/home-assistant/common-tasks/os/apps/#app-options)。

{% details "示例负载" %}

```json
{
  "uuid": "12a3456bc78d90123ef4567g789012h3",
  "version": "{{current_version}}",
  "installation_type": "Home Assistant OS",
  "supervisor": {
    "healthy": true,
    "supported": true,
    "arch": "amd64"
  },
  "operating_system": {
    "board": "odroid-n2",
    "version": "{{site.data.version_data.hassos['odroid-n2']}}"
  },
  "integrations": ["awesome_integration"],
  "addons": [
      {
          "slug": "awesome_addon",
          "protected": true,
          "version": "1.0.0",
          "auto_update": false
      }
  ],
  "energy": {
    "configured": true
  },
  "recorder": {
    "engine": "sqlite",
    "version": "123"
  },
  "certificate": false
}
```

{% enddetails %}

### 统计

_需要启用基本分析。_

统计仅包括计数，不包括名称。具体包括：

- 集成数量。
- 用户数量。
- 实体数量。
- 自动化数量。

如果你的系统包含 Supervisor，这还会包含：

- Home Assistant 中安装的应用数量。

{% details "示例负载" %}

```json
{
  "uuid": "12a3456bc78d90123ef4567g789012h3",
  "version": "{{current_version}}",
  "installation_type": "Home Assistant OS",
  "supervisor": {
    "healthy": true,
    "supported": true,
    "arch": "amd64"
  },
  "operating_system": {
    "board": "odroid-n2",
    "version": "{{site.data.version_data.hassos['odroid-n2']}}"
  },
  "state_count": 1,
  "automation_count": 2,
  "integration_count": 3,
  "addon_count": 4,
  "user_count": 5
}
```

{% enddetails %}

### 诊断

如果启用，当发生意外错误时会收集崩溃报告并上传到 [Sentry](https://sentry.io)。这些报告有助于开发者修复错误并提高性能和稳定性。

崩溃报告仅对 Home Assistant Core 开发者可见。此选项目前仅限于 {% term "Home Assistant Supervisor" %} 和 [OS-Agent](https://github.com/home-assistant/os-agent)。

## 数据存储和处理

所有数据由 Home Assistant Analytics Receiver 接收和处理。源代码可在 [GitHub 上的 analytics.home-assistant.io](https://github.com/home-assistant/analytics.home-assistant.io) 获取。

当你的安装发送负载时，该负载包含一个唯一标识符。此标识符仅用于确保你的安装只被计数一次，并确保重复提交不会使总计数据虚增。

你的数据存储在 [Cloudflare 的 Key-Value 存储](https://www.cloudflare.com/products/kv/)中，自上次更新起最长保留 60 天。如果你的安装停止发送数据，该条目将在此期限后自动移除。

只有汇总和匿名的总计数据会在 [analytics.home-assistant.io](https://analytics.home-assistant.io) 上公开。每个安装的原始负载永远不会被发布。

以下是一个示例，说明信息在服务器上如何存储：

{% configuration_basic %}
"uuid:12a3456bc78d90123ef4567g789012h3":
  description: "{'version': '{{current_version}}', 'installation_type': 'Home Assistant OS', 'country': 'NO'}"
{% endconfiguration_basic %}

## 更改或禁用分析

你可以随时通过前往 {% my analytics title="**设置** > **系统** > **分析**" %} 来更改你要共享的选项。禁用某个选项会立即生效。与你的安装相关的任何数据将在 60 天无更新后从接收器中移除。
