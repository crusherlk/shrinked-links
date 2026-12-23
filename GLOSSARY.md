# Shrinked Links

A link shortening platform: authenticated **Users** create short **Links** and can see who **visited** them.

## Language

**Link**:
A shortened URL owned by a **User**, reachable via its shortcode.
_Avoid_: shrinked-link, alias, test link

**User**:
An authenticated account that owns **Links**.
_Avoid_: account, member

**Visitor**:
A single IP address that has clicked a given **Link** at least once. Visitors are counted per Link — the same IP on two different Links is two Visitors.
_Avoid_: unique click, unique visitor, IP record

**Click**:
One follow of a **Link**. A Visitor's first Click creates their record; every later Click by the same Visitor only refreshes when they were last seen.
_Avoid_: hit, view
