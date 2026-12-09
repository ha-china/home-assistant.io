---
title: "泄露的密码与机密信息"
description: "应用中不安全机密信息的警告意味着什么，如何查找并替换泄露的密码，以及该检查如何保护您的隐私。"
---

在使用 {% term "Home Assistant Supervisor" %} 的安装上，例如 {% term "Home Assistant Operating System" %}，Home Assistant 可以检查您的应用配置中的密码是否曾出现在已知的数据泄露事件中。它使用 Have I Been Pwned（HIBP）的 [Pwned Passwords](https://haveibeenpwned.com/Passwords) 服务进行此检查。曾出现在数据泄露中的密码也被称为 pwned（已泄露）。

您的密码绝不会被发送到任何地方。Home Assistant 只发送每个密码指纹（fingerprint）的前 5 个字符，从中无法还原出密码。详情请参阅[该检查如何保护您的密码](#how-the-check-protects-your-passwords)。

从 Supervisor 2026.10.3 开始，该检查默认关闭。在较旧版本上，或者如果之前保存安全设置时该检查处于启用状态，即使您没有明确开启它，它也可能运行。有关开启或关闭该检查的步骤，请参阅[开启或关闭该检查](#turning-the-check-on-or-off)。

## 该警告意味着什么

如果检查发现泄露的密码，Home Assistant 会在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 下显示一个修复项：**在应用配置中检测到不安全的机密信息**。它会告诉您哪个应用使用了曾出现在数据泄露中的密码。例如："应用 Samba share 在其配置中使用的机密信息/密码被检测为不安全。"

在此警告中，机密信息指的是应用配置中的密码，即应用显示为密码输入框的那些选项。如果应用从您的 `secrets.yaml` 文件中读取密码，该密码也会被检查。

警告会指出应用名称，但不会指出具体选项或账户。该检查只比较密码，因此不知道密码属于哪个选项或账户。例如，如果 Mosquitto broker 有多个登录账户，警告不会说明是哪个登录使用了泄露的密码。

泄露的密码是公开已知的，因此会让您的系统更容易被入侵。请尽快更换它。

## 查找并更换泄露的密码

1. 前往 {% my supervisor title="**Settings** > **Apps" %}，选择警告中提到的应用。
2. 打开 **Configuration** 选项卡。
   - 在 **Options** 下查找密码输入框。带有列表的应用（例如 Mosquitto broker 的登录账户）可能为每个条目都有一个密码输入框。
3. 确定哪个密码被泄露了：
   - 如果某个密码较短、常见，或者您在其他地方也使用它，那它最可能是泄露的那个。
   - 要检查某个密码，请在 [Pwned Passwords](https://haveibeenpwned.com/Passwords) 页面上输入它。该页面会在您的浏览器中以与 Home Assistant 相同的隐私方式进行检查。详情请参阅[该检查如何保护您的密码](#how-the-check-protects-your-passwords)。
   - 如果您无法确定是哪个密码，请将它们全部更换。
4. 将泄露的密码更换为新的、唯一的密码，然后选择 **Save**。
   - 如果密码来自您的 `secrets.yaml` 文件，请在该文件中修改它。
5. 在所有使用该密码的地方更新密码。例如，在登录 Mosquitto broker 的设备上，或在连接 Samba share 的计算机上。
6. 重启该应用。
   - Home Assistant 会在大约一小时内再次检查该密码。如果它不再泄露，警告就会消失。

## 该检查如何保护您的密码

该检查绝不会将您的密码发送到任何地方。它使用一种称为 [k-匿名性（k-anonymity）][k-anonymity] 的方法：

1. Home Assistant 为每个密码创建 SHA-1 哈希值。哈希值是密码的指纹，从中无法还原出密码。
2. Home Assistant 只将该哈希值的前 5 个字符发送给 Pwned Passwords 服务。
3. 该服务返回所有以这 5 个字符开头的泄露密码哈希值。这通常是数百个哈希值。
4. Home Assistant 在您自己的系统上将它们与完整的哈希值进行比较。

该服务永远不会看到您的密码或其完整哈希值，因此无法得知您检查的是哪个密码。

[在这篇 Cloudflare 博客文章中阅读更多关于 k-匿名性的内容][k-anonymity]。

<a id="turning-off-the-pwned-secrets-check"></a>

## 开启或关闭该检查

自 Supervisor 2026.10.3 起，该检查默认关闭。如果您之前自己开启或关闭过它，您的选择将保持不变。

### 前提条件

- 使用 {% term "Home Assistant Supervisor" %} 的安装，例如 {% term "Home Assistant Operating System" %}。
  - 其他安装类型（例如 Home Assistant Container）没有应用，也不会运行此检查。
- 能够访问 Home Assistant 的[命令行](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)。

### 开启或关闭该检查

1. 打开 Home Assistant 的命令行。
2. 运行以下命令之一：
   - 开启该检查：

     ```bash
     ha security options --pwned=true
     ```

   - 关闭该检查：

     ```bash
     ha security options --pwned=false
     ```

[k-anonymity]: https://blog.cloudflare.com/validating-leaked-passwords-with-k-anonymity/
