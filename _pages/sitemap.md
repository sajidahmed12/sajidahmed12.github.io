---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

{% include base_path %}

<div class="page__content" markdown="1">

All pages on this site. An [XML version]({{ base_path }}/sitemap.xml) is also available for search engines.

## Pages

- [Home]({{ base_path }}/) — about me and news
{% for link in site.data.navigation.main %}- [{{ link.title }}]({{ base_path }}{{ link.url }})
{% endfor %}

## Teaching

{% for post in site.teaching reversed %}- [{{ post.title }}]({{ base_path }}{{ post.url }}){% if post.venue %} — {{ post.venue }}{% endif %}
{% endfor %}

</div>
