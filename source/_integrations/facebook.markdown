---
description: 关于如何将 Facebook 用户通知添加到 Home Assistant 的说明。
ha_release: 0.36
ha_domain: facebook
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Facebook Messenger** {% term integration %} 集成由 [Facebook](https://facebook.com) 提供支持，可通过 Facebook Messenger 发送通知。

要在您的安装中使用此通知 {% term integration %} 集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: facebook
    page_access_token: FACEBOOK_PAGE_ACCESS_TOKEN
```

{% configuration %}
page_access_token:
  description: "您的 Facebook 主页的访问令牌。更多信息请查看 [Facebook Messenger Platform](https://developers.facebook.com/docs/messenger-platform/webhooks)。"
  required: true
  type: string
name:
  description: 设置可选参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: "`notify`"
  type: string
{% endconfiguration %}

### 用法

通过 Facebook 通知动作，您可以借助自己的 Facebook 主页将通知发送到您的 Facebook Messenger。为此，您需要创建一个 [Facebook 主页和应用](https://developers.facebook.com/docs/messenger-platform/getting-started/quick-start)。您可以按照[此处所述](/home-assistant/integrations/notify/)调用通知动作来控制它。它将以您的主页名义向 **target** 指定的用户在 Messenger 上发送消息。更多信息请参阅[快速入门](https://developers.facebook.com/docs/messenger-platform/getting-started/quick-start)指南。
**target** 中使用的电话号码应已在 Facebook Messenger 上注册。收件人的电话号码应采用 +1(212)555-2368 格式。如果您的应用尚未获得 Facebook 批准，则收件人必须是您的 Facebook 应用的管理员、开发者或测试者。关于电话号码的[更多信息](https://developers.facebook.com/docs/messenger-platform/reference/send-api#phone_number)。

```yaml
# Example automation notification entry
automation:
  - alias: "Evening Greeting"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: notify.facebook
        data:
          message: "Good Evening"
          target:
            - '+919413017584'
            - '+919784516314'
```

您也可以向未在 Facebook 上存储电话号码的用户发送消息，但这需要一些额外的工作。Messenger 平台使用特定于主页的用户 ID 而不是全局用户 ID。您需要在 Facebook 开发者控制台中为 "messages" 事件启用一个 webhook。当用户向主页发送消息时，该 webhook 将在有效负载中收到该用户特定于主页的 ID。下面是一个简单的 PHP 脚本，它会对消息 "get my id" 作出反应，并发送一条包含该用户 ID 的回复：

```php
<?php

$access_token = "";
$verify_token = "";

if (isset($_REQUEST['hub_challenge'])) {
    $challenge        = $_REQUEST['hub_challenge'];
    $hub_verify_token = $_REQUEST['hub_verify_token'];

    if ($hub_verify_token === $verify_token) {
        echo $challenge;
    }
}

$input   = json_decode(file_get_contents('php://input'), true);
$sender  = $input['entry'][0]['messaging'][0]['sender']['id'];
$message = $input['entry'][0]['messaging'][0]['message']['text'];

if (preg_match('/get my id/', strtolower($message))) {
    $url      = 'https://graph.facebook.com/v2.10/me/messages?access_token=' . $access_token;
    $ch       = curl_init($url);
    $jsonData = '{
        "recipient":{
            "id":"' . $sender . '"
        },
        "message":{
            "text":"Your ID: ' . $sender . '"
        }
      }';

    $jsonDataEncoded = $jsonData;
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $jsonDataEncoded);
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);

    if (!empty($input['entry'][0]['messaging'][0]['message'])) {
        $result = curl_exec($ch);
    }
}

```

### 富媒体消息
您还可以发送富媒体消息（卡片、按钮、图片、视频等）。关于支持哪些消息类型以及如何构建它们，请参阅[信息](https://developers.facebook.com/docs/messenger-platform/reference/send-api)。

```yaml
# Example script with a notification entry with a rich message

script:
  test_fb_notification:
    sequence:
      - action: notify.facebook
        data:
          message: Some text before the quick replies
          target: 0034643123212
          data:
            quick_replies:
              - content_type: text
                title: Red
                payload: DEVELOPER_DEFINED_PAYLOAD_FOR_PICKING_RED
              - content_type: text
                title: Blue
                payload: DEVELOPER_DEFINED_PAYLOAD_FOR_PICKING_BLUE
```
