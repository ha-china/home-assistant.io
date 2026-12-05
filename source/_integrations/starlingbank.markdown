---
description: 如何在 Home Assistant 中集成您的 Starling Bank 账户。
ha_release: 0.79
ha_domain: starlingbank
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Starling Bank** {% term integration %} 集成允许您在 Home Assistant 中以传感器的形式监控您的账户余额数据。

- 钱不够用时关灯？
- 达到储蓄目标时播放一首歌？
- 透支时发出警报？

您可以在[他们的网站](https://www.starlingbank.com/)上找到更多关于 Starling Bank 的信息。关于其 API 的信息可以在他们的[开发者网站](https://developer.starlingbank.com/)上找到。

## 访问令牌

一旦您拥有了自己的 Starling 银行账户，您需要在[这里](https://developer.starlingbank.com/signup)注册一个 Starling 开发者账户。您不需要进行任何开发，但需要获取一个“个人访问令牌”（Personal Access Token），以便集成访问您的账户余额。

{% note %}
您可以控制此令牌授予的访问权限。此集成只需要非常基础的访问权限（见下文）。
{% endnote %}

注册完成后：

1. 将您的个人 Starling Bank 账户连接到您的开发者账户。前往您开发者账户的 [Personal Access Page](https://developer.starlingbank.com/personal)。
2. 按照说明生成二维码，并在 Starling 手机应用中扫描，以授权并将您的银行账户关联到开发者账户。
3. 前往您开发者账户的 [Personal Access Section](https://developer.starlingbank.com/personal/token)。
4. 点击“Create Token”。
5. 为您的令牌命名，例如“Home Assistant”。
6. 勾选“account:read”和“balance:read”权限。其他权限可以不勾选。
7. 点击“Create”并记下新创建的令牌，您在 Home Assistant 配置中会用到它。

## 配置

要在您的安装中添加 Starling 账户余额传感器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}
```yaml
# Example configuration.yaml entry
sensor:
  - platform: starlingbank
    accounts:
      - access_token: YOUR_PERSONAL_ACCESS_TOKEN
```

{% configuration %}
accounts:
  description: Starling 账户列表。允许您监控多个 Starling 账户。
  required: true
  type: list
name:
  description: 账户的友好名称。
  required: false
  type: string
  default: Starling
sandbox:
  description: 用于测试目的。如果您使用的是沙盒（sandbox）Starling 账户的访问令牌，请设置为 true。
  required: false
  default: false
  type: boolean
access_token:
  description: 您的个人访问令牌。
  required: true
  type: string
balance_types:
  description: 选择监控您的已清算余额（cleared balance）或有效余额（effective balance）（或两者）。
  required: false
  type: list
  default: 两种余额类型都将被监控。
  keys:
    cleared_balance:
      description: 不包括未完成的交易。
    effective_balance:
      description: 包括未完成的交易。
{% endconfiguration %}
