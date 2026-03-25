import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'hashtags.show': { paramsTuple: [ParamValue]; params: {'name': ParamValue} }
    'register.create': { paramsTuple?: []; params?: {} }
    'register.store': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'verify.email': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'timeline': { paramsTuple?: []; params?: {} }
    'profile.show': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
    'users.follow': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'follow_requests.accept': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'follow_requests.reject': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.block': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.store': { paramsTuple?: []; params?: {} }
    'tweets.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.likes.toggle': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'grok.tweet': { paramsTuple?: []; params?: {} }
    'grok.hashtags': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'hashtags.show': { paramsTuple: [ParamValue]; params: {'name': ParamValue} }
    'register.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'verify.email': { paramsTuple?: []; params?: {} }
    'timeline': { paramsTuple?: []; params?: {} }
    'profile.show': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
    'tweets.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'hashtags.show': { paramsTuple: [ParamValue]; params: {'name': ParamValue} }
    'register.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'verify.email': { paramsTuple?: []; params?: {} }
    'timeline': { paramsTuple?: []; params?: {} }
    'profile.show': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
    'tweets.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'register.store': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'users.follow': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'follow_requests.accept': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'follow_requests.reject': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.block': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.store': { paramsTuple?: []; params?: {} }
    'tweets.likes.toggle': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'grok.tweet': { paramsTuple?: []; params?: {} }
    'grok.hashtags': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'tweets.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}