---
description: 将 Amazon Web Services 与 Home Assistant 集成的说明。
ha_release: '0.91'
ha_domain: aws
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**AWS** {% term integration %} 集成提供了一个与 [Amazon Web Services](https://aws.amazon.com/) 交互的统一入口。目前它提供了一个通知平台，可以向 [AWS SQS](https://aws.amazon.com/sqs/)、[AWS SNS](https://aws.amazon.com/sns/) 发送消息，或调用 [AWS Lambda](https://aws.amazon.com/lambda/) 函数。

## 设置

使用 Amazon Web Services 需要拥有一个 AWS 账户，可以在[这里](https://aws.amazon.com/free/)创建一个并享受 12 个月的免费套餐优惠。即使在最初的 12 个月内，如果您使用的资源超出了免费套餐提供的额度，仍可能会被收费。我们建议您在 [AWS Billing Console](https://console.aws.amazon.com/billing/) 中密切关注您的费用。您可以阅读[控制您的 AWS 成本](https://aws.amazon.com/getting-started/hands-on/control-your-costs-free-tier-budgets/)指南了解更多信息。

`aws` 集成中使用的 `lambda`、`sns`、`sqs` 和 `events` 服务，都为所有用户提供**永久免费**（Always Free）套餐，即使在 12 个月期限之后也是如此。家庭自动化中的一般使用很可能不会达到免费套餐的限制。请阅读 [Lambda 定价](https://aws.amazon.com/lambda/pricing/)、[SNS 定价](https://aws.amazon.com/sns/pricing/)、[SQS 定价](https://aws.amazon.com/sqs/pricing/)和 [EventBridge 定价](https://aws.amazon.com/eventbridge/pricing/)了解更多详情。

`aws` 集成使用 [botocore](https://botocore.amazonaws.com/v1/documentation/api/latest/index.html) 与 Amazon Web Services 通信，[AWS Command Client Interface](https://aws.amazon.com/cli/) 工具也使用它。因此，`aws` 与 `awscli` 工具共享相同的凭证和配置文件。请阅读[配置 AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html) 了解如何获取访问密钥以及如何在本地系统上安全管理它们。

## 配置

要在您的安装中使用 `aws` 集成和 `notify` 平台，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
aws:
  credentials:
    - name: My AWS Account
      aws_access_key_id: AWS_ID
      aws_secret_access_key: AWS_SECRET
  notify:
    # use the first credential defined in aws integration by default
    - service: lambda
      region_name: us-east-1
```

### 凭证配置

{% configuration %}
name:
  description: 为您的 AWS 凭证指定一个名称，以便在其他 AWS 平台中引用它。
  required: true
  type: string
aws_access_key_id:
  description: 您的 AWS Access Key ID。如果提供此项，则还必须提供 `aws_secret_access_key`，并且**不得**提供 `profile_name`。如果提供了 `aws_secret_access_key`，则此项为必填。
  required: false
  type: string
aws_secret_access_key:
  description: 您的 AWS Secret Access Key。如果提供此项，则还必须提供 `aws_access_key_id`，并且**不得**提供 `profile_name`。如果提供了 `aws_access_key_id`，则此项为必填。
  required: false
  type: string
profile_name:
  description: 凭证配置文件的名称。
  required: false
  type: string
validate:
  description: 是否在使用前验证凭证。验证凭证需要 `IAM.GetUser` 权限。
  required: false
  default: true
  type: boolean
{% endconfiguration %}

### notify 配置

{% configuration %}
service:
  description: 用于通知的 Amazon Web Services 服务。可以选择 `lambda`、`sns` 或 `sqs`。
  required: true
  type: string
region_name:
  description: 要连接的区域标识符，例如 `us-east-1`。
  required: true
  type: string
credential_name:
  description: 对某个 `aws` 凭证的引用。如果未提供 `credential_name`、`aws_access_key_id` 或 `profile_name` 中的任何一项，通知平台将使用 `~/.aws` 中定义的 `default profile`。
  required: false
  type: string
aws_access_key_id:
  description: 您的 AWS Access Key ID。如果提供此项，则还必须提供 `aws_secret_access_key`。
  required: false
  type: string
aws_secret_access_key:
  description: 您的 AWS Secret Access Key。如果提供此项，则还必须提供 `aws_access_key_id`。如果提供了 aws_access_key_id，则此项为必填。
  required: false
  type: string
profile_name:
  description: 凭证配置文件的名称。
  required: false
  type: string
name:
  description: 设置可选参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
context:
  description: 一个可选的字典，您可以提供它以将自定义上下文传递给通知处理程序。
  required: false
  type: string
{% endconfiguration %}

## Lambda 通知用法

AWS Lambda 是一个通知平台，因此可以通过调用 `notify` 动作来控制它，[如这里所述](/home-assistant/integrations/notify/)。它会为通知负载中给出的所有目标调用一个 Lambda 函数。目标可以格式化为函数名、完整的 ARN（[Amazon Resource Name](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html)）或部分 ARN。更多信息请参阅 [botocore 文档](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/services/lambda/client/invoke.html)。

Lambda 事件负载将包含动作负载中传递的所有内容。以下是一个将发送到 Lambda 的负载示例：

```json
{
  "title": "Test message!",
  "target": "arn:aws:lambda:us-east-1:123456789012:function:ProcessKinesisRecords",
  "data": {
    "test": "okay"
  },
  "message": "Hello world!"
}
```

上下文将如下所示：

```json
{
  "custom": {
    "two": "three",
    "test": "one"
  }
}
```

## SNS 通知用法

AWS SNS 是一个通知平台，因此可以通过调用 `notify` 动作来控制它，[如这里所述](/home-assistant/integrations/notify/)。它会向通知负载中给出的所有目标发布一条消息。目标必须是 SNS 主题或端点 ARN（[Amazon Resource Name](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html)）。更多信息请参阅 [botocore 文档](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/services/sns/client/publish.html)。

如果存在 SNS Subject，它将被设置为标题。负载中除消息之外的所有属性都将作为字符串化的消息属性发送。

### 在 AWS 中设置 SNS

- 登录您的 AWS 控制台，在 "Security and Identity" 下选择 "Identity & Access Management"。
- 在左侧选择 "Users"，然后点击 "Create New Users"。在此输入一个名称，然后点击 "Create"。
- 您可以下载凭证，或点击箭头一次性显示它们。

{% warning %}
如果您不下载它们，将会丢失，并且必须重新创建一个新用户。
{% endwarning %}

- 将此处显示的两个密钥复制/粘贴到您的 {% term "`configuration.yaml`" %} 文件中。
- 在屏幕左侧返回 "Users"，选择您刚创建的用户。在 "Permissions" 选项卡中点击 "Attach Policy" 图标。搜索 "SNS" 并附加 "AmazonSNSFullAccess" 策略。
- 回到 AWS 控制台，您现在需要找到 "SNS" 并点击进入该服务。它位于 Mobile Services 组下。
- 在左侧选择 "Topics"，然后选择 "Create new topic"。
- 选择一个主题名称（Topic Name）和显示名称（Display Name）。
- 现在勾选您刚创建的主题旁边的复选框，在 Actions 下选择 "Subscribe to topic"。
- 在弹出的框中，选择 Protocol = SMS，并在 "Endpoint" 旁边输入您希望发送短信的电话号码。然后点击 "Create"。
- 对其他号码重复上述步骤。
- 回到 "Users" 部分，您会看到一行以 "arn:" 开头、以您之前选择的主题名称结尾的长字母数字字符串。这就是您在 Home Assistant 中的 "target"（目标）。

## SQS 通知用法

AWS SQS 是一个通知平台，因此可以通过调用 `notify` 动作来控制它，[如这里所述](/home-assistant/integrations/notify/)。它会向队列发布一条消息，针对通知负载中给出的所有目标。目标必须是一个 SQS 主题 URL。更多信息请参阅 [SQS 文档](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-message-identifiers.html)和 [botocore 文档](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/services/sqs/client/send_message.html)

SQS 事件负载将包含动作负载中传递的所有内容。SQS 负载将以字符串化的 JSON 形式发布。负载中除消息之外的所有属性也将作为字符串化的消息属性发送。以下是一个将发布到 SQS 队列的消息示例：

```json
{
  "title": "Test message!",
  "target": "https://sqs.us-east-1.amazonaws.com/123456789012/queue2%22",
  "data": {
    "test": "okay"
  },
  "message": "Hello world!"
}
```
## EventBridge 通知用法

AWS EventBridge 是一个通知平台，因此可以通过调用 `notify` 动作来控制它，[如这里所述](/home-assistant/integrations/notify/)。它会向事件总线发布一条消息，针对通知负载中给出的所有目标。目标必须是给定凭证可访问的事件总线的名称。目标不是必需的，如果未指定任何目标，将使用默认事件总线。更多信息请参阅 [EventBridge 文档](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html)和 [botocore 文档](https://boto3.amazonaws.com/v1/documentation/api/latest/reference/services/events/client/put_events.html)

根据动作负载生成事件详情有两种方式。如果指定了 `detail` 属性，则其值将被序列化为 JSON 对象并用作事件详情。如果未指定该属性，则 `message` 属性的值将被序列化为一个简单的 JSON 对象，其中包含一个名为 `message` 的键，其值为提供给动作的消息。

以下是几个展示动作输入及对应 API 条目的示例：

```jsonc
// Service call payload
{
  "message": "Hello world!"
}

// Corresponding Entries
{
  "Detail": "{\"message\": \"Hello world!\"}"
  "DetailType": "",
  "Source": "homeassistant",
  "Resources": [],
}
```

```jsonc
// Service Call Payload:
{
  "target": ["eventbus1", "eventbus2"]
  "data": {
    "detail_type": "test_event":
    "detail": {
      "key1", "value1",
      "key2", "value2"
    },
    "resources": ["resource1", "resource2"],
    "source": "example"
  }
  
}

// Corresponding Entries
[
  {
    "Detail": "{\"key1\": \"value1\",\"key2\": \"key2\": \"value2\"}"
    "DetailType": "test_event",
    "EventBusName": "eventbus1",
    "Resources": ["resource1", "resource2"],
    "Source": "example"
  },
  {
    "Detail": "{\"key1\": \"value1\",\"key2\": \"key2\": \"value2\"}"
    "DetailType": "test_event",
    "EventBusName": "eventbus2",
    "Resources": ["resource1", "resource2"],
    "Source": "example"
  }
]

```
