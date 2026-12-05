---
title: "更新个人资料"
action: mastodon.update_profile
domain: mastodon
response: optional
description: "更新您的 Mastodon 个人资料信息和图片。"
related_actions:
  - mastodon.post
  - mastodon.get_account
  - mastodon.mute_account
  - mastodon.unmute_account
---

**Mastodon: Update profile** 动作会更改您 Mastodon 个人资料上的信息和图片。

当您希望个人资料反映家中的实时情况时，这非常实用，例如用当前室内温度更新您的简介，或根据季节更换页眉图片。您可以更新显示名称、简介、图片以及多项个人资料设置。

{% include actions/ui_header.md %}

要从自动化或脚本中更新您的个人资料：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mastodon: Update profile**。
6. 选择要更新的 **Mastodon account**，并设置您想要更改的字段。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Mastodon account:
  description: 要更新其个人资料的 Mastodon 账户。
  required: true
Display name:
  description: 要在您的个人资料上设置的显示名称。
  required: false
Bio:
  description: 要在您的个人资料上设置的简介。您可以提及其他人或使用话题标签。
  required: false
Profile picture:
  description: 要设置为头像的图片。支持 WEBP、PNG 或 JPG。最大 8 MB。会缩小至 400x400px。不能与删除头像同时使用。
  required: false
Profile picture alt text:
  description: "为盲人或视障人士描述您头像的替代文本。提示：如果使用个人照片，请用第三人称用几个词描述照片中的人，并避免使用 *Photo of* 之类的冗余短语。例如：*Alex wearing a green shirt and glasses*。"
  required: false
Delete profile picture:
  description: 永久移除您当前的头像。不能与设置头像同时使用。
  required: false
Header picture:
  description: 要设置为个人资料页眉的图片。支持 WEBP、PNG 或 JPG。最大 8 MB。会缩小至 1500x500px。不能与删除页眉图片同时使用。
  required: false
Header picture alt text:
  description: 为盲人或视障人士描述您的个人资料页眉的替代文本。
  required: false
Delete header picture:
  description: 永久移除您当前的页眉图片。不能与设置页眉图片同时使用。
  required: false
Lock profile:
  description: 锁定您的个人资料。锁定的个人资料需要您批准关注者，并向非关注者隐藏您的帖子。
  required: false
Automated account:
  description: 向他人表明该账户主要执行自动化操作。
  required: false
Discoverable:
  description: 您的个人资料是否应可被发现。公开帖子和个人资料可能会在 Mastodon 上被推荐或精选。
  required: false
Extra fields:
  description: 最多四个额外的个人资料字段，以名称和值对的形式提供，例如您的主页或人称代词。这会替换所有现有字段，而不仅仅是您在此处设置的字段。
  required: false
Attribution domains:
  description: 允许为您署名的网站，这可以防止虚假署名。这会替换所有现有的署名域名，而不仅仅是您在此处设置的域名。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mastodon.update_profile`。一个基本示例如下：

{% example %}
action: |
  action: mastodon.update_profile
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    display_name: "Home Assistant"
    note: "Automated updates from my smart home."
{% endexample %}

要查找 `config_entry_id`，请前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}，选择此动作，选择您的 Mastodon 账户，然后切换到 YAML 模式。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要使用的 Mastodon 配置条目的 ID。
  required: true
  type: string
display_name:
  description: >
    要在您的个人资料上设置的显示名称。
  required: false
  type: string
note:
  description: >
    要在您的个人资料上设置的简介。您可以提及其他人或使用话题标签。
  required: false
  type: string
avatar:
  description: >
    要设置为头像的图片。支持 WEBP、PNG 或 JPG。最大 8 MB。
    会缩小至 400x400px。不能与 delete_avatar 同时使用。
  required: false
  type: map
avatar_description:
  description: >
    "为盲人或视障人士描述您头像的替代文本。提示：如果使用个人照片，请用第三人称用几个词描述照片中的人，并避免使用 *Photo of* 之类的冗余短语。例如：*Alex wearing a green shirt and glasses*。"
  required: false
  type: string
delete_avatar:
  description: >
    永久移除您当前的头像。不能与
    avatar 同时使用。
  required: false
  type: boolean
  default: false
header:
  description: >
    要设置为个人资料页眉的图片。支持 WEBP、PNG 或 JPG。最大 8 MB。
    会缩小至 1500x500px。不能与 delete_header 同时使用。
  required: false
  type: map
header_description:
  description: >
    为盲人或视障人士描述您的个人资料页眉的替代文本。
  required: false
  type: string
delete_header:
  description: >
    永久移除您当前的页眉图片。不能与
    header 同时使用。
  required: false
  type: boolean
  default: false
locked:
  description: >
    锁定您的个人资料。锁定的个人资料需要您批准关注者，
    并向非关注者隐藏您的帖子。
  required: false
  type: boolean
  default: false
bot:
  description: >
    向他人表明该账户主要执行自动化操作。
  required: false
  type: boolean
  default: false
discoverable:
  description: >
    您的个人资料是否应可被发现。公开帖子和个人资料
    可能会在 Mastodon 上被推荐或精选。
  required: false
  type: boolean
  default: false
fields:
  description: >
    最多四个额外的个人资料字段，以名称和值对的形式提供。这会替换
    所有现有字段，而不仅仅是您在此处设置的字段。
  required: false
  type: list
attribution_domains:
  description: >
    允许为您署名的网站，这可以防止虚假署名。
    这会替换所有现有的署名域名，而不仅仅是您在此处设置的
    域名。
  required: false
  type: list
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
