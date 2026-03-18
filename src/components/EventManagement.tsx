import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { toast } from "sonner@2.0.3";
import {
  PartyPopper,
  Search,
  Edit,
  Trash2,
  Plus,
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  Users,
  Upload,
  X
} from "lucide-react";
import { EVENT_IMAGES } from "../constants/images";

interface EventManagementProps {
  onBack: () => void;
}

interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees: number;
  category: string;
  description: string;
  status: "active" | "cancelled" | "completed";
  imageUrl: string;
}

const initialEvents: Event[] = [
  {
    id: 1,
    name: 'Musical Evening with Classical Legends',
    date: '2025-11-15',
    time: '6:00 PM',
    location: 'Community Center, Sector 12',
    attendees: 45,
    maxAttendees: 60,
    category: 'Music',
    description: 'An evening of classical music performances',
    status: 'active',
    imageUrl: EVENT_IMAGES.MUSIC
  },
  {
    id: 2,
    name: 'Art & Craft Workshop',
    date: '2025-11-18',
    time: '3:00 PM',
    location: 'Creative Studio, Downtown',
    attendees: 28,
    maxAttendees: 30,
    category: 'Art',
    description: 'Learn pottery and painting techniques',
    status: 'active',
    imageUrl: EVENT_IMAGES.ART
  },
  {
    id: 3,
    name: 'Book Club: Monthly Discussion',
    date: '2025-11-20',
    time: '4:00 PM',
    location: 'Library Hall, City Center',
    attendees: 22,
    maxAttendees: 40,
    category: 'Literature',
    description: 'Discussion on latest bestseller',
    status: 'active',
    imageUrl: EVENT_IMAGES.LITERATURE
  },
  {
    id: 4,
    name: 'Gardening Club Meet',
    date: '2025-11-25',
    time: '10:00 AM',
    location: 'Botanical Garden',
    attendees: 35,
    maxAttendees: 50,
    category: 'Gardening',
    description: 'Seasonal planting workshop',
    status: 'active',
    imageUrl: EVENT_IMAGES.GARDENING
  },
];

export function EventManagement({ onBack }: EventManagementProps) {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    maxAttendees: 0,
    category: "Music",
    description: ""
  });

  const resetForm = () => {
    setFormData({
      name: "",
      date: "",
      time: "",
      location: "",
      maxAttendees: 0,
      category: "Music",
      description: ""
    });
    setImageUrl("");
    setImagePreview("");
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        toast.error('Please select a valid image file');
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImageUrl(base64String);
        setImagePreview(base64String);
        toast.success('Image uploaded successfully!');
      };
      reader.onerror = () => {
        toast.error('Failed to upload image');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImageUrl("");
    setImagePreview("");
    // Reset both file inputs
    const fileInput = document.getElementById('event-image-upload') as HTMLInputElement;
    const fileInputEdit = document.getElementById('event-image-upload-edit') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
    if (fileInputEdit) {
      fileInputEdit.value = '';
    }
  };

  const handleAddEvent = () => {
    const newEvent: Event = {
      id: events.length + 1,
      name: formData.name,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      attendees: 0,
      maxAttendees: formData.maxAttendees,
      category: formData.category,
      description: formData.description,
      status: "active",
      imageUrl: imageUrl || EVENT_IMAGES[formData.category.toUpperCase() as keyof typeof EVENT_IMAGES] || EVENT_IMAGES.MUSIC
    };

    setEvents([...events, newEvent]);
    toast.success(`Event "${formData.name}" added successfully!`);
    setShowAddDialog(false);
    resetForm();
  };

  const handleEditEvent = (event: Event) => {
    setSelectedEvent(event);
    setFormData({
      name: event.name,
      date: event.date,
      time: event.time,
      location: event.location,
      maxAttendees: event.maxAttendees,
      category: event.category,
      description: event.description
    });
    setImageUrl(event.imageUrl);
    setImagePreview(event.imageUrl);
    setShowEditDialog(true);
  };

  const handleSaveEdit = () => {
    if (!selectedEvent) return;

    const updatedEvents = events.map(e => {
      if (e.id === selectedEvent.id) {
        return {
          ...e,
          name: formData.name,
          date: formData.date,
          time: formData.time,
          location: formData.location,
          maxAttendees: formData.maxAttendees,
          category: formData.category,
          description: formData.description,
          imageUrl: imageUrl || EVENT_IMAGES[formData.category.toUpperCase() as keyof typeof EVENT_IMAGES] || EVENT_IMAGES.MUSIC
        };
      }
      return e;
    });

    setEvents(updatedEvents);
    toast.success(`Event "${formData.name}" updated successfully!`);
    setShowEditDialog(false);
    setSelectedEvent(null);
    resetForm();
  };

  const handleDeleteEvent = (event: Event) => {
    if (confirm(`Are you sure you want to delete "${event.name}"?`)) {
      setEvents(events.filter(e => e.id !== event.id));
      toast.success(`Event "${event.name}" deleted successfully!`);
    }
  };

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate stats
  const totalEvents = events.length;
  const activeEvents = events.filter(e => e.status === "active").length;
  const totalAttendees = events.reduce((sum, e) => sum + e.attendees, 0);
  const avgAttendance = totalEvents > 0 ? Math.round(totalAttendees / totalEvents) : 0;

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Header */}
      <div className="bg-[#2C3E50] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-[28px] font-semibold">Event Management</h1>
                <p className="text-sm text-white/80 mt-1">Manage community events and activities</p>
              </div>
            </div>
            <Button
              className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
              onClick={() => setShowAddDialog(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Event
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Events</p>
                  <h3 className="text-[28px] font-semibold text-[#2C3E50] mt-1">{totalEvents}</h3>
                </div>
                <PartyPopper className="w-8 h-8 text-[#2C3E50]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Events</p>
                  <h3 className="text-[28px] font-semibold text-[#2ECC71] mt-1">{activeEvents}</h3>
                </div>
                <Calendar className="w-8 h-8 text-[#2ECC71]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Attendees</p>
                  <h3 className="text-[28px] font-semibold text-[#F39C12] mt-1">{totalAttendees}</h3>
                </div>
                <Users className="w-8 h-8 text-[#F39C12]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Attendance</p>
                  <h3 className="text-[28px] font-semibold text-[#2C3E50] mt-1">{avgAttendance}</h3>
                </div>
                <Users className="w-8 h-8 text-[#2C3E50]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Events List */}
        <Card>
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-[20px] font-semibold">All Events</CardTitle>
                <CardDescription>Manage and track community events</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-[#f8f9fa]">
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow key={event.id} className="hover:bg-[#f8f9fa]">
                    <TableCell>{event.id}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{event.name}</span>
                        <span className="text-xs text-muted-foreground">{event.description}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span>{event.date}</span>
                        <span className="text-xs text-muted-foreground">{event.time}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{event.location}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{event.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <span>{event.attendees}/{event.maxAttendees}</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={event.status === "active" ? "default" : "outline"}
                        className={event.status === "active" ? "bg-[#2ECC71]" : ""}
                      >
                        {event.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#2C3E50]"
                          onClick={() => handleEditEvent(event)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600"
                          onClick={() => handleDeleteEvent(event)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add Event Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Event</DialogTitle>
            <DialogDescription>
              Create a new community event
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Event Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter event name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date *</Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Time *</Label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Location *</Label>
              <Input
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Enter event location"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Music">Music</SelectItem>
                    <SelectItem value="Art">Art</SelectItem>
                    <SelectItem value="Literature">Literature</SelectItem>
                    <SelectItem value="Gardening">Gardening</SelectItem>
                    <SelectItem value="Fitness">Fitness</SelectItem>
                    <SelectItem value="Social">Social</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Max Attendees *</Label>
                <Input
                  type="number"
                  value={formData.maxAttendees}
                  onChange={(e) => setFormData({ ...formData, maxAttendees: parseInt(e.target.value) })}
                  placeholder="50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description *</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter event description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Event Image</Label>
              <p className="text-sm text-muted-foreground mb-2">
                Upload a custom image for this event. If not uploaded, a default category image will be used.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Input
                    id="event-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('event-image-upload')?.click()}
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {imagePreview ? 'Change Image' : 'Upload Image'}
                  </Button>
                </div>
                {imagePreview && (
                  <div className="relative inline-block w-full">
                    <img
                      src={imagePreview}
                      alt="Event preview"
                      className="w-full h-48 object-cover rounded-md border"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 bg-white/90 hover:bg-white shadow-md"
                      onClick={handleRemoveImage}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAddDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button
              onClick={handleAddEvent}
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              disabled={!formData.name || !formData.date || !formData.time || !formData.location || !formData.description}
            >
              Add Event
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Event Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Event</DialogTitle>
            <DialogDescription>
              Update event details
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Event Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter event name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date *</Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Time *</Label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Location *</Label>
              <Input
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Enter event location"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Music">Music</SelectItem>
                    <SelectItem value="Art">Art</SelectItem>
                    <SelectItem value="Literature">Literature</SelectItem>
                    <SelectItem value="Gardening">Gardening</SelectItem>
                    <SelectItem value="Fitness">Fitness</SelectItem>
                    <SelectItem value="Social">Social</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Max Attendees *</Label>
                <Input
                  type="number"
                  value={formData.maxAttendees}
                  onChange={(e) => setFormData({ ...formData, maxAttendees: parseInt(e.target.value) })}
                  placeholder="50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description *</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter event description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Event Image</Label>
              <p className="text-sm text-muted-foreground mb-2">
                Upload a custom image for this event. If not uploaded, a default category image will be used.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Input
                    id="event-image-upload-edit"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('event-image-upload-edit')?.click()}
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {imagePreview ? 'Change Image' : 'Upload Image'}
                  </Button>
                </div>
                {imagePreview && (
                  <div className="relative inline-block w-full">
                    <img
                      src={imagePreview}
                      alt="Event preview"
                      className="w-full h-48 object-cover rounded-md border"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 bg-white/90 hover:bg-white shadow-md"
                      onClick={handleRemoveImage}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowEditDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              disabled={!formData.name || !formData.date || !formData.time || !formData.location || !formData.description}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}