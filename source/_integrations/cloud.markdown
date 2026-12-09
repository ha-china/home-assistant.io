---
description: 启用 Home Assistant Link 集成。
ha_categories:
  - ai_voice.speech
  - other_ecosystems
ha_release: '0.60'
ha_domain: cloud
related:
  - url: https://support.nabucasa.com/hc/categories/24734619902749
    title: Home Assistant Link 用户文档
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: 使用 Home Assistant Link 设置语音助手
---

Home Assistant Link 可让你快速将本地 Home Assistant 与各种云服务集成，例如以下服务：

- [Amazon Alexa](https://support.nabucasa.com/hc/articles/25619363899677)
- [Google Home](https://support.nabucasa.com/hc/articles/25619376817053)
- [安全远程访问](https://support.nabucasa.com/hc/sections/26496346499997)
- [语音转文本](https://support.nabucasa.com/hc/articles/29718084245149)
- [文本转语音](https://support.nabucasa.com/hc/articles/25619386304541)
- [异地备份位置](https://support.nabucasa.com/hc/sections/26353804834973)
- [Webhook 支持](https://support.nabucasa.com/hc/articles/25619382358685)
- [更好的 WebRTC](https://support.nabucasa.com/hc/articles/25619464018461)，用于摄像头流式传输

## 配置

此 {% term integration %} 默认已启用，除非你已禁用或从配置中移除 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry to enable the Home Assistant Link integration
cloud:
```

有关更多配置可能性的文档位于 [NabuCasa](https://www.nabucasa.com/config/)

激活后，转到 Home Assistant 中的配置面板，创建账户并登录。如果你没有看到 **设置** 面板，请确保你的 {% term "`configuration.yaml`" %} 文件中启用了以下选项。

```yaml
config:
```

{% include integrations/actions.md %}

## Home Assistant Link 自动化示例

借助远程访问动作，你可以决定你的 Home Assistant 何时可从家外访问。

{% include docs/paste_yaml_tip.md %}

### 自动化：离开家时开启远程访问

仅在你真正需要时开启远程访问。此自动化会在你离开家时将其开启。

- **触发器**：离开区域
  - **目标**：你
  - **区域**：家
- **动作**：Home Assistant Link：启用 Home Assistant Link 远程访问

{% details "YAML example for turning on remote access when you leave" %}

{% example %}
automation: |
  alias: "Turn on remote access when I leave"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: cloud.remote_connect
{% endexample %}

{% enddetails %}

### 自动化：到家时关闭远程访问

当你在家时，你通过本地网络访问 Home Assistant。此自动化会在你到家时关闭远程访问。

- **触发器**：进入区域
  - **目标**：你
  - **区域**：家
- **动作**：Home Assistant Link：禁用 Home Assistant Link 远程访问

{% details "YAML example for turning off remote access when you get home" %}

{% example %}
automation: |
  alias: "Turn off remote access when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: cloud.remote_disconnect
{% endexample %}

{% enddetails %}
