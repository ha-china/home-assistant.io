---
description: 自动更新您的 AWS Route53 DNS 记录。
ha_release: 0.81
ha_domain: route53
related:
  - docs: /docs/configuration/
    title: 配置文件
---

借助 **AWS Route53** {% term integration %}（集成），您可以让 AWS Route53 DNS 记录保持最新。

该集成每小时运行一次，也可以通过 `route53.update_records` 动作手动启动。

此平台使用 [ipify.org](https://www.ipify.org/) 的 API 来设置公网 IP 地址。

## 设置

您需要在 AWS 账户中配置合适的 IAM 策略和 API 密钥，此功能才能正常工作。

如果您熟悉此流程，可以跳过下一节，直接前往配置部分。

在 AWS 方面，您需要执行以下操作：

1. 在 Route53 中为您拥有并管理的域名创建一个合适的区域（zone），以域名 `home.yourdomain.com` 为例。

2. 创建完成后，记下该域名的托管区域 ID（Hosted Zone ID）值。插件和 IAM 配置都需要用到它。

3. 创建一个 IAM 策略，明确提供对该域名的更新和查询权限，并且对 AWS 账户没有其他任何权限。

下面是一个 IAM 策略示例，别忘了在 Resource 行中更新您的区域 ID。

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "VisualEditor0",
            "Effect": "Allow",
            "Action": [
                "route53:GetHostedZone",
                "route53:ChangeResourceRecordSets",
                "route53:ListResourceRecordSets"
            ],
            "Resource": "arn:aws:route53:::hostedzone/YOURZONEIDGOESHERE"
        },
        {
            "Sid": "VisualEditor1",
            "Effect": "Allow",
            "Action": "route53:TestDNSAnswer",
            "Resource": "*"
        }
    ]
}
```

4. 完成上述操作后，创建一个名为 `homeassistant` 的新用户，并将该 IAM 策略添加到此用户，使其能够管理这个 DNS 资源。

5. 在 `homeassistant` 用户的安全凭证选项卡下，创建一组访问密钥，用于放置在集成定义的 YAML 中。

## 配置

要在您的安装中使用 {% term integration %}（集成），请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
route53:
  aws_access_key_id: ABC123
  aws_secret_access_key: DEF456
  zone: ZONEID678
  domain: yourdomain.com
  records:
    - vpn
    - hassio
    - home
```

{% configuration route53 %}
aws_access_key_id:
  description: 对该域名具有 IAM 访问权限的账户的 AWS 访问密钥 ID。
  required: true
  type: string
aws_secret_access_key:
  description: 对该域名具有 IAM 访问权限的账户的 AWS 秘密访问密钥。
  required: true
  type: string
zone:
  description: Route53 中该域名的 AWS 区域 ID。
  required: true
  type: string
domain:
  description: Route53 中该域名的域名名称。
  required: true
  type: string
records:
  description: 您要更新的记录列表。使用 `.` 更新默认记录，即 *yourdomain.com*。
  required: true
  type: list
ttl:
  description: DNS 记录的 TTL 值。
  required: false
  type: integer
  default: 300
{% endconfiguration %}

{% include integrations/actions.md %}
