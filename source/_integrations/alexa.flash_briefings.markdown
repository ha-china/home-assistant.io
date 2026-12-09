---
title: "Amazon Alexa 快讯简报"
description: "有关如何使用 Home Assistant 创建快讯简报技能的说明。"
ha_release: "0.31"
ha_domain: alexa
---

## 快讯简报技能

从 [0.31][zero-three-one] 版本开始，Home Assistant 支持新的 [Alexa 快讯简报技能 API][flash-briefing-api]。快讯简报技能会新增一个由 Home Assistant 生成的快讯简报来源。

### 要求

Amazon 要求技能端点必须通过 SSL 托管。自签名证书是可以的，因为我们的技能只会在开发模式下运行。请阅读[我们的博客][blog-lets-encrypt]，了解如何为 Home Assistant 设置加密。使用 [Let's Encrypt](/home-assistant/addons/lets_encrypt/) 和 [Duck DNS](/home-assistant/addons/duckdns/) 应用是最简单的方法。如果你无法让 HTTPS 正常运行，可以考虑使用[这个适用于 Alexa 技能的 AWS Lambda 代理](https://community.home-assistant.io/t/5230)。

此外，请注意在撰写本文时，你的 Alexa 技能端点_必须_通过 443 端口接受请求。Home Assistant HTTP 服务器的默认端口是 8123。你可以通过两种方式处理这一点：

1. 在你的路由器中，将外部端口 443 转发到 Home Assistant HTTP 服务器端口。
2. 在 {% my network title="**设置** > **系统** > **网络**" %} 的 **HTTP 服务器** 部分中，将 Home Assistant HTTP 服务器端口更改为 443。

[blog-lets-encrypt]: /blog/2015/12/13/setup-encryption-using-lets-encrypt/

### 在 Home Assistant 中配置快讯简报技能

你可以为 `title`、`audio`、`text` 和 `display_url` 配置参数使用[模板]。

下面是一个快讯简报技能的示例配置，它会告诉你谁在家：


```yaml
# Example configuration.yaml entry
alexa:
  flash_briefings:
    password: YOUR_PASSWORD
    whoishome:
      - title: Who's at home?
        text: >
          {%- if is_state('device_tracker.paulus', 'home') and
                 is_state('device_tracker.anne_therese', 'home') -%}
            You are both home, you silly
          {%- else -%}
            Anne Therese is at {{ states("device_tracker.anne_therese") }}
            and Paulus is at {{ states("device_tracker.paulus") }}
          {% endif %}
```


如果你愿意，可以为同一个信息源添加多个条目。Amazon 要求的 UID 和时间戳会在启动时随机生成，并在每次 Home Assistant 重启时发生变化。

有关允许的配置参数和格式的更多信息，请参阅 [Amazon 文档][flash-briefing-api-docs]。

### 配置你的快讯简报技能

- 登录 [Amazon 开发者控制台][amazon-dev-console]
- 点击“Create Alexa Skills”按钮
- 点击右上角的蓝色“Console”按钮
- 点击右上角的浅蓝色“Create Skill”按钮
  - 技能信息
    - 你可以输入任意名称
    - 在“Choose a model”中选择“Flash Briefing”
    - 点击右上角的“Create Skill”
  - 快讯简报
    - 输入自定义错误消息，例如“This skill is currently not available.”
    - 添加新信息源
      - 在 Preamble 中，输入“From Home Assistant”（或任何你喜欢的内容）
      - 在 Name 中，输入“Home Assistant”
      - 选择内容类型“Text”
      - 选择一个流派，例如“Other”
      - 在 Feed 中，输入 `https://YOUR_HOST/api/alexa/flash_briefings/BRIEFING_ID?password=YOUR_PASSWORD`，其中 `BRIEFING_ID` 是你在配置中输入的键（例如上面示例中的 `whoishome`）。**注意：** 不要使用非标准的 HTTP 或 HTTPS 端口，AWS 不会连接到它。
      - 你可以使用这个[专门尺寸的 Home Assistant 徽标][large-icon]作为信息源图标
      - 点击“Add”
      - 点击右上角的“Save”
  - 测试
    - 通过所有验证进入此界面后，你现在可以点击“< Back to All Skills”，因为你的快讯简报现在已作为“Development”服务提供。
- 要调用你的快讯简报，请在手机上打开 Alexa 应用，或访问 [Alexa 设置站点][alexa-settings-site]，打开“Skills”配置部分，选择“Your Skills”，滚动到底部，点击你刚刚创建的快讯简报技能，启用它，然后管理快讯简报并按需调整顺序。最后，向你的 Echo 询问你的“news”、“flash briefing”或“briefing”。

[amazon-dev-console]: https://developer.amazon.com/alexa
[flash-briefing-api]: https://developer.amazon.com/docs/flashbriefing/understand-the-flash-briefing-skill-api.html
[flash-briefing-api-docs]: https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/flash-briefing-skill-api-feed-reference
[large-icon]: /images/integrations/alexa/alexa-512x512.png
[small-icon]: /images/integrations/alexa/alexa-108x108.png
[templates]: /docs/templating/
[zero-three-one]: /blog/2016/10/22/flash-briefing-updater-hacktoberfest/
[alexa-settings-site]: https://alexa.amazon.com/
[emulated-hue-integration]: /integrations/emulated_hue/
