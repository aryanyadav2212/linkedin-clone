import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CURRENT_USER_ID, createInitialState } from "../data/mockData";
import type {
  AppNotification,
  AppPersistedState,
  ConnectionStatus,
  DemoSession,
  Member,
  Post,
  PostTag,
  ProfileUpdateInput,
} from "../types";
import { createId } from "../utils/format";
import {
  clearPersistedState,
  loadPersistedState,
  savePersistedState,
} from "../utils/storage";

export interface ToastMessage {
  id: string;
  text: string;
  tone?: "default" | "success" | "warning";
}

interface AppContextValue {
  members: Member[];
  currentUser: Member;
  posts: Post[];
  connections: Record<string, ConnectionStatus>;
  notifications: AppNotification[];
  savedJobIds: string[];
  appliedJobIds: string[];
  session: DemoSession | null;
  unreadCount: number;
  toasts: ToastMessage[];
  getMemberById: (id: string) => Member | undefined;
  createPost: (content: string, tag: PostTag) => void;
  deletePost: (postId: string) => void;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  updateProfile: (input: ProfileUpdateInput) => void;
  toggleConnection: (memberId: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  toggleSaveJob: (jobId: string) => void;
  applyToJob: (jobId: string, title: string, company: string) => void;
  signInDemo: (email: string) => void;
  signUpDemo: (name: string, email: string) => void;
  signOutDemo: () => void;
  resetDemoData: () => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function initializeState(): AppPersistedState {
  return loadPersistedState() ?? createInitialState();
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppPersistedState>(initializeState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage["tone"] = "default") => {
      const id = createId("toast");
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    [],
  );

  const memberMap = useMemo(() => {
    const map = new Map<string, Member>();
    for (const member of state.members) {
      map.set(member.id, member);
    }
    return map;
  }, [state.members]);

  const getMemberById = useCallback(
    (id: string) => memberMap.get(id),
    [memberMap],
  );

  const currentUser = useMemo(() => {
    return (
      state.members.find((m) => m.id === CURRENT_USER_ID) ?? state.members[0]
    );
  }, [state.members]);

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications],
  );

  const createPost = useCallback(
    (content: string, tag: PostTag) => {
      const trimmed = content.trim();
      if (!trimmed) return;

      const newPost: Post = {
        id: createId("post"),
        authorId: CURRENT_USER_ID,
        content: trimmed,
        tag,
        createdAt: new Date().toISOString(),
        likedByIds: [],
        comments: [],
        reposts: 0,
        bookmarkedByMe: false,
      };

      setState((prev) => ({
        ...prev,
        posts: [newPost, ...prev.posts],
        members: prev.members.map((m) =>
          m.id === CURRENT_USER_ID
            ? { ...m, postImpressions: m.postImpressions + 12 }
            : m,
        ),
      }));
      pushToast("Post published to your feed.", "success");
    },
    [pushToast],
  );

  const deletePost = useCallback(
    (postId: string) => {
      setState((prev) => ({
        ...prev,
        posts: prev.posts.filter(
          (p) => !(p.id === postId && p.authorId === CURRENT_USER_ID),
        ),
      }));
      pushToast("Post removed from your feed.");
    },
    [pushToast],
  );

  const toggleLike = useCallback((postId: string) => {
    setState((prev) => {
      const target = prev.posts.find((p) => p.id === postId);
      if (!target) return prev;

      const alreadyLiked = target.likedByIds.includes(CURRENT_USER_ID);
      const nextPosts = prev.posts.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          likedByIds: alreadyLiked
            ? post.likedByIds.filter((id) => id !== CURRENT_USER_ID)
            : [...post.likedByIds, CURRENT_USER_ID],
        };
      });

      return {
        ...prev,
        posts: nextPosts,
      };
    });
  }, []);

  const toggleBookmark = useCallback(
    (postId: string) => {
      setState((prev) => {
        const target = prev.posts.find((p) => p.id === postId);
        if (!target) return prev;
        const willSave = !target.bookmarkedByMe;
        pushToast(
          willSave ? "Post saved to bookmarks." : "Removed from bookmarks.",
        );
        return {
          ...prev,
          posts: prev.posts.map((p) =>
            p.id === postId ? { ...p, bookmarkedByMe: willSave } : p,
          ),
        };
      });
    },
    [pushToast],
  );

  const addComment = useCallback(
    (postId: string, content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;

      const comment = {
        id: createId("cmt"),
        postId,
        authorId: CURRENT_USER_ID,
        content: trimmed,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => {
        const target = prev.posts.find((p) => p.id === postId);
        if (!target) return prev;

        const nextNotifications =
          target.authorId !== CURRENT_USER_ID
            ? [
                {
                  id: createId("notif"),
                  type: "comment" as const,
                  actorId: CURRENT_USER_ID,
                  message: "replied to a discussion you joined.",
                  targetPath: `/profile/${target.authorId}`,
                  createdAt: new Date().toISOString(),
                  read: false,
                },
                ...prev.notifications,
              ]
            : prev.notifications;

        return {
          ...prev,
          posts: prev.posts.map((post) =>
            post.id === postId
              ? { ...post, comments: [...post.comments, comment] }
              : post,
          ),
          notifications: nextNotifications,
        };
      });
      pushToast("Comment added.", "success");
    },
    [pushToast],
  );

  const updateProfile = useCallback(
    (input: ProfileUpdateInput) => {
      setState((prev) => ({
        ...prev,
        members: prev.members.map((member) =>
          member.id === CURRENT_USER_ID
            ? {
                ...member,
                name: input.name.trim(),
                headline: input.headline.trim(),
                location: input.location.trim(),
                company: input.company.trim(),
                about: input.about.trim(),
                skills: input.skills,
                openTo: input.openTo.trim() || undefined,
                website: input.website.trim() || undefined,
                coverPattern: input.coverPattern,
                avatarTone: input.avatarTone,
              }
            : member,
        ),
        session: prev.session
          ? { ...prev.session, name: input.name.trim() }
          : prev.session,
      }));
      pushToast("Profile updated locally.", "success");
    },
    [pushToast],
  );

  const toggleConnection = useCallback(
    (memberId: string) => {
      if (memberId === CURRENT_USER_ID) return;
      setState((prev) => {
        const current = prev.connections[memberId] ?? "none";
        const memberName =
          prev.members.find((m) => m.id === memberId)?.name ?? "Member";

        let next: ConnectionStatus;
        let nextNotifications = prev.notifications;

        if (current === "none") {
          next = "pending";
          pushToast(`Connection request sent to ${memberName}.`, "success");
          nextNotifications = [
            {
              id: createId("notif"),
              type: "connection_request",
              actorId: memberId,
              message: `received your connection request (demo).`,
              targetPath: `/network`,
              createdAt: new Date().toISOString(),
              read: false,
            },
            ...prev.notifications,
          ];
        } else if (current === "pending") {
          next = "connected";
          pushToast(`You are now connected with ${memberName}.`, "success");
          nextNotifications = [
            {
              id: createId("notif"),
              type: "connection_accepted",
              actorId: memberId,
              message: "is now part of your demo network.",
              targetPath: `/profile/${memberId}`,
              createdAt: new Date().toISOString(),
              read: false,
            },
            ...prev.notifications,
          ];
        } else {
          next = "none";
          pushToast(`Disconnected from ${memberName}.`);
        }

        return {
          ...prev,
          connections: {
            ...prev.connections,
            [memberId]: next,
          },
          notifications: nextNotifications,
        };
      });
    },
    [pushToast],
  );

  const markNotificationRead = useCallback((notificationId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n,
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    pushToast("All notifications marked as read.");
  }, [pushToast]);

  const toggleSaveJob = useCallback(
    (jobId: string) => {
      setState((prev) => {
        const exists = prev.savedJobIds.includes(jobId);
        pushToast(exists ? "Removed from saved roles." : "Role saved locally.");
        return {
          ...prev,
          savedJobIds: exists
            ? prev.savedJobIds.filter((id) => id !== jobId)
            : [...prev.savedJobIds, jobId],
        };
      });
    },
    [pushToast],
  );

  const applyToJob = useCallback(
    (jobId: string, title: string, company: string) => {
      setState((prev) => {
        if (prev.appliedJobIds.includes(jobId)) return prev;
        return {
          ...prev,
          appliedJobIds: [...prev.appliedJobIds, jobId],
          notifications: [
            {
              id: createId("notif"),
              type: "job",
              actorId: "member-elena",
              message: `Demo application recorded for ${title} at ${company}.`,
              targetPath: "/jobs",
              createdAt: new Date().toISOString(),
              read: false,
            },
            ...prev.notifications,
          ],
        };
      });
      pushToast(`Demo application recorded for ${company}.`, "success");
    },
    [pushToast],
  );

  const signInDemo = useCallback(
    (email: string) => {
      const normalized = email.trim().toLowerCase();
      setState((prev) => {
        const activeUser =
          prev.members.find((m) => m.id === CURRENT_USER_ID) ?? prev.members[0];
        return {
          ...prev,
          session: {
            signedIn: true,
            name: activeUser.name,
            email: normalized,
            signedInAt: new Date().toISOString(),
          },
        };
      });
      pushToast("Signed in to local demo workspace.", "success");
    },
    [pushToast],
  );

  const signUpDemo = useCallback(
    (name: string, email: string) => {
      const cleanName = name.trim();
      const cleanEmail = email.trim().toLowerCase();
      setState((prev) => ({
        ...prev,
        members: prev.members.map((m) =>
          m.id === CURRENT_USER_ID ? { ...m, name: cleanName } : m,
        ),
        session: {
          signedIn: true,
          name: cleanName,
          email: cleanEmail,
          signedInAt: new Date().toISOString(),
        },
      }));
      pushToast("Demo profile ready in browser storage.", "success");
    },
    [pushToast],
  );

  const signOutDemo = useCallback(() => {
    setState((prev) => ({
      ...prev,
      session: null,
    }));
    pushToast("Signed out of demo session.");
  }, [pushToast]);

  const resetDemoData = useCallback(() => {
    clearPersistedState();
    const fresh = createInitialState();
    setState(fresh);
    pushToast("Demo data restored to defaults.", "warning");
  }, [pushToast]);

  const value = useMemo<AppContextValue>(
    () => ({
      members: state.members,
      currentUser,
      posts: state.posts,
      connections: state.connections,
      notifications: state.notifications,
      savedJobIds: state.savedJobIds,
      appliedJobIds: state.appliedJobIds,
      session: state.session,
      unreadCount,
      toasts,
      getMemberById,
      createPost,
      deletePost,
      toggleLike,
      toggleBookmark,
      addComment,
      updateProfile,
      toggleConnection,
      markNotificationRead,
      markAllNotificationsRead,
      toggleSaveJob,
      applyToJob,
      signInDemo,
      signUpDemo,
      signOutDemo,
      resetDemoData,
      dismissToast,
    }),
    [
      state,
      currentUser,
      unreadCount,
      toasts,
      getMemberById,
      createPost,
      deletePost,
      toggleLike,
      toggleBookmark,
      addComment,
      updateProfile,
      toggleConnection,
      markNotificationRead,
      markAllNotificationsRead,
      toggleSaveJob,
      applyToJob,
      signInDemo,
      signUpDemo,
      signOutDemo,
      resetDemoData,
      dismissToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside <AppProvider>");
  }
  return ctx;
}
