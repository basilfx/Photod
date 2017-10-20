/* @flow */

declare type GraphQLResponseRoot = {
  data?: Query | Mutation;
  errors?: Array<GraphQLResponseError>;
}

declare type GraphQLResponseError = {
  message: string;            // Required for all errors
  locations?: Array<GraphQLResponseErrorLocation>;
  [propName: string]: any;    // 7.2.2 says 'GraphQL servers may provide additional entries to error'
}

declare type GraphQLResponseErrorLocation = {
  line: number;
  column: number;
}

declare type Query = {
  /** The ID of the object */
  node: ?Node;
  /** The ID of the object */
  mediaFile: ?MediaFile;
  mediaFiles: ?MediaFileConnection;
  /** The ID of the object */
  tag: ?Tag;
  tags: ?TagConnection;
  faces: ?FaceConnection;
  /** The ID of the object */
  person: ?Person;
  persons: ?PersonConnection;
  /** The ID of the object */
  album: ?Album;
  albums: ?AlbumConnection;
  /** The ID of the object */
  directory: ?Directory;
  directories: ?DirectoryConnection;
  shares: ?ShareConnection;
  jobs: ?JobConnection;
  me: ?User;
}

/**
  An object with an ID
*/
declare type Node = MediaFile | Directory | Album | Tag | Face | Person | Text | Palette | Share | User | Thumbnail | Filmstrip | Job;

declare type MediaFile = {
  /** The ID of the object. */
  id: string;
  created: any;
  modified: any;
  path: string;
  mimeType: string;
  digest: string;
  version: number;
  name: ?string;
  directory: ?Directory;
  albums: ?AlbumConnection;
  tags: ?TagConnection;
  fileSize: ?number;
  width: ?number;
  height: ?number;
  aspectRatio: ?number;
  duration: ?number;
  orientation: ?number;
  flip: ?boolean;
  recorded: ?any;
  faces: ?FaceConnection;
  texts: ?TextConnection;
  palette: ?PaletteConnection;
  shared: ?ShareConnection;
  thumbnails: ?ThumbnailConnection;
  filmstrips: ?FilmstripConnection;
  url: ?string;
  facesCount: ?number;
  locationsCount: ?number;
  starred: ?boolean;
}

declare type Directory = {
  /** The ID of the object. */
  id: string;
  path: string;
  depth: number;
  numchild: number;
  fullPath: string;
  name: string;
  mediaFiles: ?MediaFileConnection;
  children: ?DirectoryConnection;
  childrenCount: ?number;
  totalChildrenCount: ?number;
  mediaFilesCount: ?number;
  totalMediaFilesCount: ?number;
}

declare type MediaFileConnection = {
  pageInfo: PageInfo;
  edges: Array<MediaFileEdge>;
}

declare type PageInfo = {
  /** When paginating forwards, are there more items? */
  hasNextPage: boolean;
  /** When paginating backwards, are there more items? */
  hasPreviousPage: boolean;
  /** When paginating backwards, the cursor to continue. */
  startCursor: ?string;
  /** When paginating forwards, the cursor to continue. */
  endCursor: ?string;
}

declare type MediaFileEdge = {
  /** The item at the end of the edge */
  node: ?MediaFile;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type DirectoryConnection = {
  pageInfo: PageInfo;
  edges: Array<DirectoryEdge>;
}

declare type DirectoryEdge = {
  /** The item at the end of the edge */
  node: ?Directory;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type AlbumConnection = {
  pageInfo: PageInfo;
  edges: Array<AlbumEdge>;
}

declare type AlbumEdge = {
  /** The item at the end of the edge */
  node: ?Album;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Album = {
  /** The ID of the object. */
  id: string;
  path: string;
  depth: number;
  numchild: number;
  created: any;
  modified: any;
  name: string;
  mediaFiles: ?MediaFileConnection;
  children: ?AlbumConnection;
  childrenCount: ?number;
  totalChildrenCount: ?number;
  mediaFilesCount: ?number;
  totalMediaFilesCount: ?number;
}

declare type TagConnection = {
  pageInfo: PageInfo;
  edges: Array<TagEdge>;
}

declare type TagEdge = {
  /** The item at the end of the edge */
  node: ?Tag;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Tag = {
  /** The ID of the object. */
  id: string;
  label: string;
  mediaFiles: ?MediaFileConnection;
}

declare type FaceConnection = {
  pageInfo: PageInfo;
  edges: Array<FaceEdge>;
}

declare type FaceEdge = {
  /** The item at the end of the edge */
  node: ?Face;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Face = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFile;
  path: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  person: ?Person;
  isConfirmed: boolean;
  isIgnored: boolean;
  isManual: boolean;
}

declare type Person = {
  /** The ID of the object. */
  id: string;
  name: string;
  faces: ?FaceConnection;
  facesCount: ?number;
}

declare type TextConnection = {
  pageInfo: PageInfo;
  edges: Array<TextEdge>;
}

declare type TextEdge = {
  /** The item at the end of the edge */
  node: ?Text;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Text = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFile;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  content: string;
  confidence: number;
}

declare type PaletteConnection = {
  pageInfo: PageInfo;
  edges: Array<PaletteEdge>;
}

declare type PaletteEdge = {
  /** The item at the end of the edge */
  node: ?Palette;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Palette = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFile;
  color: string;
  prominence: number;
  classifiedColor: string;
}

declare type ShareConnection = {
  pageInfo: PageInfo;
  edges: Array<ShareEdge>;
}

declare type ShareEdge = {
  /** The item at the end of the edge */
  node: ?Share;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Share = {
  /** The ID of the object. */
  id: string;
  created: any;
  modified: any;
  mediaFile: MediaFile;
  user: User;
  data: ?string;
  token: string;
  views: number;
  expires: ?any;
  url: ?string;
}

declare type User = {
  /** The ID of the object. */
  id: string;
  lastLogin: ?any;
  /** Designates that this user has all permissions without explicitly assigning them. */
  isSuperuser: boolean;
  /** Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only. */
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  /** Designates whether the user can log into this admin site. */
  isStaff: boolean;
  /** Designates whether this user should be treated as active. Unselect this instead of deleting accounts. */
  isActive: boolean;
  dateJoined: any;
  shared: ?ShareConnection;
}

declare type ThumbnailConnection = {
  pageInfo: PageInfo;
  edges: Array<ThumbnailEdge>;
}

declare type ThumbnailEdge = {
  /** The item at the end of the edge */
  node: ?Thumbnail;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Thumbnail = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFile;
  path: string;
  mimeType: string;
  width: number;
  height: number;
  quality: number;
  fileSize: ?number;
  url: ?string;
}

declare type FilmstripConnection = {
  pageInfo: PageInfo;
  edges: Array<FilmstripEdge>;
}

declare type FilmstripEdge = {
  /** The item at the end of the edge */
  node: ?Filmstrip;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Filmstrip = {
  /** The ID of the object. */
  id: string;
  mediaFile: MediaFile;
  path: string;
  mimeType: string;
  frames: number;
  width: number;
  height: number;
  quality: number;
  fileSize: ?number;
  url: ?string;
}

declare type PersonConnection = {
  pageInfo: PageInfo;
  edges: Array<PersonEdge>;
}

declare type PersonEdge = {
  /** The item at the end of the edge */
  node: ?Person;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type JobConnection = {
  pageInfo: PageInfo;
  edges: Array<JobEdge>;
}

declare type JobEdge = {
  /** The item at the end of the edge */
  node: ?Job;
  /** A cursor for use in pagination */
  cursor: string;
}

declare type Job = {
  /** The ID of the object. */
  id: string;
  created: any;
  modified: any;
  title: string;
  state: JobState;
  items: ?number;
  progress: ?number;
}

declare type JobState = "BUSY" | "DONE";

declare type Mutation = {
  search: ?Search;
  star: ?Star;
  view: ?View;
}

declare type Search = {
  results: ?Array<SearchResult>;
}

declare type SearchResult = {
  model: ?string;
  pk: ?string;
  score: ?number;
  text: ?string;
}

declare type Star = {
  star: ?boolean;
}

declare type View = {
  count: ?number;
}