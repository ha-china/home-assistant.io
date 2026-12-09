---
description: 将 Simplepush 通知添加到 Home Assistant 的说明。
ha_release: 0.29
ha_domain: simplepush
---

**Simplepush** {% term integration %} 使用 [Simplepush](https://simplepush.io/) 将通知从 Home Assistant 发送到您的 Android 和 iOS 设备。与类似的应用不同，Simplepush 应用无需注册，并支持端到端加密。

{% include integrations/config_flow.md %}

要测试服务是否正常工作，只需在命令行中使用 `curl` 发送一条消息。

```bash
curl 'https://simplepu.sh/YOUR_SIMPLEPUSH_KEY/message'
```

如果您在配置此集成时输入了密码和 salt（在 Simplepush 应用设置中定义），则从此集成发送的所有通知都将进行端到端加密。

## 通知

Simplepush 可以通过调用 [`notify` 动作](/home-assistant/integrations/notify/) 来发送通知。

您可以在 `data` 键下指定 `event`。
事件可用于自定义通知行为。

还可以在 `data` 键下指定 `attachments`。
附件可以是可以通过 URL 访问的图片、GIF 或视频文件。

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

## 示例

发送带有标题和事件的通知。

```yml
- action: notify.simplepush
    data:
      title: "This is the title"
      message: "This is the message"
      data:
        event: "event"
```

发送带有四个附件（由其 URL 定义）的通知。
附件可以是图片、GIF 或视频文件。

```yml
- action: notify.simplepush
    data:
      message: "This is the message"
      data:
        attachments:
          - image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Sample_abc.jpg"
          - image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Newtons_cradle_animation_book_2.gif"
          - video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
          - video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            thumbnail: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg"
```
